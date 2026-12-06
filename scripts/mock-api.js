/**
 * 本地测试接口（零依赖，Node.js ≥ 16）
 *
 * 启动：
 *   node scripts/mock-api.js              # 默认监听 0.0.0.0:3000，真机可访问
 *   PORT=8080 node scripts/mock-api.js    # 自定义端口
 *   HOST=127.0.0.1 node scripts/mock-api.js  # 只允许本机访问
 *
 * 说明：
 *   - 所有响应统一包一层 { code, message, data }，code = 0 表示业务成功；
 *   - /api/echo 会原样回显请求头与请求体，用于验证全局拦截器是否生效；
 *   - 已开启 CORS，允许 Authorization / X-Request-Id / X-Token 等自定义头；
 *   - 监听 0.0.0.0 是为了让同 Wi-Fi 的手机/模拟器能访问，启动时会打印可用的局域网地址。
 */

const http = require('http')
const os = require('os')

const PORT = Number(process.env.PORT || 3000)
const HOST = process.env.HOST || '0.0.0.0'

const USERS = [
	{ id: 1, name: 'vapor', role: 'admin' },
	{ id: 2, name: 'uni-app x', role: 'user' },
	{ id: 3, name: 'demo', role: 'user' }
]

/** 统一的业务响应 */
function ok(res, data, extraHeader) {
	send(res, 200, { code: 0, message: 'ok', data }, extraHeader)
}

function fail(res, status, code, message) {
	send(res, status, { code, message, data: null })
}

function send(res, status, body, extraHeader) {
	if (extraHeader != null) {
		for (const key in extraHeader) {
			res.setHeader(key, extraHeader[key])
		}
	}
	res.writeHead(status, {
		'Content-Type': 'application/json; charset=utf-8'
	})
	res.end(JSON.stringify(body))
}

/** 读取请求体（JSON 或纯文本） */
function readBody(req) {
	return new Promise((resolve) => {
		const chunks = []
		let size = 0
		req.on('data', (chunk) => {
			size += chunk.length
			if (size <= 1024 * 1024) chunks.push(chunk)
		})
		req.on('end', () => {
			const text = Buffer.concat(chunks).toString('utf8')
			if (text == '') {
				resolve(null)
				return
			}
			try {
				resolve(JSON.parse(text))
			} catch (e) {
				resolve(text)
			}
		})
	})
}

/** 解析 URL 上的查询参数 */
function parseQuery(url) {
	const query = {}
	const index = url.indexOf('?')
	if (index < 0) return query
	const search = url.slice(index + 1)
	const pairs = search.split('&')
	for (let i = 0; i < pairs.length; i++) {
		if (pairs[i] == '') continue
		const eq = pairs[i].indexOf('=')
		const key = eq < 0 ? pairs[i] : pairs[i].slice(0, eq)
		const value = eq < 0 ? '' : pairs[i].slice(eq + 1)
		try {
			query[decodeURIComponent(key)] = decodeURIComponent(value)
		} catch (e) {
			query[key] = value
		}
	}
	return query
}

const server = http.createServer(async (req, res) => {
	const rawUrl = req.url || '/'
	const url = new URL(rawUrl, 'http://' + HOST + ':' + PORT)
	const pathname = url.pathname
	const query = parseQuery(rawUrl)

	// CORS：uni.request 在 Web / 浏览器预览时也会走预检
	res.setHeader('Access-Control-Allow-Origin', '*')
	res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,HEAD,OPTIONS')
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,X-Request-Id,X-Token,X-Client')
	res.setHeader('Access-Control-Expose-Headers', 'X-Server-Time')
	res.setHeader('X-Server-Time', String(Date.now()))

	if (req.method == 'OPTIONS') {
		res.writeHead(204)
		res.end()
		return
	}

	const body = await readBody(req)
	const time = new Date().toISOString()
	console.log('[' + time + '] ' + req.method + ' ' + rawUrl + '  authorization=' + (req.headers.authorization ? 'yes' : 'no'))

	// 简单健康检查
	if (pathname == '/api/hello' && req.method == 'GET') {
		ok(res, { message: 'Hello from vapor-ui mock api', now: time })
		return
	}

	// 回显：验证请求拦截器注入的 header / query / body
	if (pathname == '/api/echo') {
		ok(res, {
			method: req.method,
			url: rawUrl,
			query: query,
			headers: req.headers,
			body: body
		})
		return
	}

	// 列表：配合 baseURL + params 演示
	if (pathname == '/api/users' && req.method == 'GET') {
		let list = USERS
		if (query.keyword != null && query.keyword != '') {
			const keyword = String(query.keyword)
			list = USERS.filter((item) => item.name.indexOf(keyword) >= 0)
		}
		ok(res, { total: list.length, list }, { 'X-Server-Time': String(Date.now()) })
		return
	}

	// 登录：返回 token，供全局请求拦截器自动注入
	if (pathname == '/api/login' && req.method == 'POST') {
		const data = body != null && typeof body == 'object' ? body : {}
		if (data.username == '' || data.password == '') {
			fail(res, 200, 1001, '用户名或密码不能为空')
			return
		}
		ok(res, {
			token: 'mock-token-' + Date.now(),
			user: { username: data.username || 'vapor', nickname: '演示用户' }
		})
		return
	}

	// 慢接口：验证 abort()
	if (pathname == '/api/slow') {
		const ms = query.ms != null ? Math.min(Number(query.ms) || 3000, 10000) : 3000
		setTimeout(() => {
			if (res.writableEnded || res.destroyed) return
			ok(res, { waited: ms, message: '慢请求完成' })
		}, ms)
		return
	}

	// HTTP 错误：验证默认 validateStatus（非 2xx 走 reject）
	if (pathname == '/api/error/404') {
		fail(res, 404, 404, '资源不存在')
		return
	}
	if (pathname == '/api/error/500') {
		fail(res, 500, 500, '服务端异常')
		return
	}

	// 业务错误：HTTP 200 但 code != 0，由二次封装的响应拦截器拦截
	if (pathname == '/api/error/business') {
		fail(res, 200, 4001, '业务校验失败：演示业务码错误')
		return
	}

	fail(res, 404, 404, 'Not Found: ' + pathname)
})

server.listen(PORT, HOST, () => {
	console.log('mock api listening on http://' + HOST + ':' + PORT)
	console.log('本机：      http://127.0.0.1:' + PORT + '/api/hello')
	const lanList = lanAddresses()
	for (let i = 0; i < lanList.length; i++) {
		console.log('局域网(' + lanList[i].name + ')：http://' + lanList[i].address + ':' + PORT + '/api/hello')
	}
	if (lanList.length == 0) {
		console.log('没找到局域网地址，真机调试请确认电脑已连 Wi-Fi / 网线')
	}
	console.log('真机/模拟器把 baseURL 换成上面任一局域网地址（手机与电脑要同一 Wi-Fi）')
	console.log('endpoints: /api/hello  /api/echo  /api/users  /api/login  /api/slow  /api/error/404  /api/error/500  /api/error/business')
})

/** 列出可用的局域网 IPv4 地址，供真机调试使用 */
function lanAddresses() {
	const result = []
	const ifaces = os.networkInterfaces()
	for (const name in ifaces) {
		const items = ifaces[name]
		if (items == null) continue
		for (let i = 0; i < items.length; i++) {
			const item = items[i]
			if (item.family != 'IPv4' || item.internal) continue
			result.push({ name: name, address: item.address })
		}
	}
	return result
}

function shutdown() {
	server.close(() => process.exit(0))
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
