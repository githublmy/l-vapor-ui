import json, struct, os, re, sys

# Windows 中文控制台默认 GBK，无法打印 ✓/❌ 等字符，强制 UTF-8 输出避免 UnicodeEncodeError
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

# 仓库根：以脚本所在 tools/ 目录的上一级为准，跨机器通用
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGIN = os.path.join(ROOT, 'uni_modules', 'vapor-ui')
TTF = os.path.join(PLUGIN, 'static', 'vapor-icons.ttf')
TS = os.path.join(PLUGIN, 'components', 'vapor-icon', 'icons.ts')
JSON_SRC = os.path.join(ROOT, 'tools', 'icons', 'iconfont.json')

def read_cmap(path):
    with open(path, 'rb') as f:
        data = f.read()
    num_tables = struct.unpack('>H', data[4:6])[0]
    tables = {}
    for i in range(num_tables):
        off = 12 + i * 16
        tag = data[off:off+4].decode('latin1')
        toff, tlen = struct.unpack('>II', data[off+8:off+16])
        tables[tag] = (toff, tlen)
    coff = tables['cmap'][0]
    n = struct.unpack('>H', data[coff+2:coff+4])[0]
    best = None
    for i in range(n):
        rec = coff + 4 + i * 8
        pid, eid, suboff = struct.unpack('>HHI', data[rec:rec+8])
        fmt = struct.unpack('>H', data[coff+suboff:coff+suboff+2])[0]
        if fmt in (4, 12):
            if best is None or fmt == 12:
                best = (fmt, coff + suboff)
            if fmt == 12:
                break
    fmt, sub = best
    codes = set()
    if fmt == 4:
        segX2 = struct.unpack('>H', data[sub+6:sub+8])[0]
        seg = segX2 // 2
        endoff = sub + 14
        startoff = endoff + segX2 + 2
        for i in range(seg):
            end = struct.unpack('>H', data[endoff+i*2:endoff+i*2+2])[0]
            start = struct.unpack('>H', data[startoff+i*2:startoff+i*2+2])[0]
            if start == 0xFFFF:
                continue
            codes.update(range(start, end + 1))
    else:
        ngroups = struct.unpack('>I', data[sub+12:sub+16])[0]
        for i in range(ngroups):
            go = sub + 16 + i * 12
            s, e, gid = struct.unpack('>III', data[go:go+12])
            codes.update(range(s, e + 1))
    return codes

fail = []

# 1) 字体码点
font_codes = read_cmap(TTF)
pua = {c for c in font_codes if 0xE000 <= c <= 0xF8FF}
print(f'字体私用区码点: {len(pua)}')

# 2) iconfont.json 源
with open(JSON_SRC, encoding='utf-8') as f:
    meta = json.load(f)
src = {g['font_class']: int(g['unicode'], 16) for g in meta['glyphs']}
print(f'iconfont.json 字形: {len(src)}')

# 3) 生成的 icons.ts
with open(TS, encoding='utf-8') as f:
    ts_text = f.read()
gen = {}
for m in re.finditer(r"^\t'([\w\-]+)': '\\u([0-9a-f]{4,6})',$", ts_text, re.M):
    gen[m.group(1)] = int(m.group(2), 16)
print(f'icons.ts 映射: {len(gen)}')

# 4) 三方一致性
if set(src) != set(gen):
    fail.append(f'名称集合不一致: 仅源 {len(set(src)-set(gen))} 个, 仅生成 {len(set(gen)-set(src))} 个')
else:
    print('名称集合一致 ✓')

mismatch = [k for k in src if k in gen and src[k] != gen[k]]
if mismatch:
    fail.append(f'码点不一致: {mismatch[:5]}')
else:
    print('码点值一致 ✓')

missing_font = [k for k, v in gen.items() if v not in font_codes]
if missing_font:
    fail.append(f'字体中缺码点: {missing_font[:5]}')
else:
    print('映射码点全部存在于字体 ✓')

extra_font = [c for c in pua if c not in set(gen.values())]
if extra_font:
    fail.append(f'字体有未映射码点: {len(extra_font)} 个')

# 5) 名称合法（组件 name 属性直接用作 class / 查表键）
bad = [k for k in gen if not re.fullmatch(r'[A-Za-z0-9_-]+', k)]
if bad:
    fail.append(f'名称含非法字符: {bad[:5]}')
else:
    print('名称字符合法 ✓')

# 6) 字体族名一致性
family_ttf = None
with open(TTF, 'rb') as f:
    data = f.read()
num_tables = struct.unpack('>H', data[4:6])[0]
tables = {}
for i in range(num_tables):
    off = 12 + i * 16
    tag = data[off:off+4].decode('latin1')
    toff, tlen = struct.unpack('>II', data[off+8:off+16])
    tables[tag] = (toff, tlen)
noff = tables['name'][0]
count, strOff = struct.unpack('>HH', data[noff+2:noff+6])
for i in range(count):
    rec = noff + 6 + i * 12
    pid, eid, lid, nid, ln, off = struct.unpack('>HHHHHH', data[rec:rec+12])
    if nid == 6:
        raw = data[noff+strOff+off: noff+strOff+off+ln]
        family_ttf = raw.decode('utf-16-be') if pid == 3 else raw.decode('latin1')
        break

fonts_scss = open(os.path.join(PLUGIN, 'components', 'vapor-icon', 'fonts.scss'), encoding='utf-8').read()
m = re.search(r"@font-face \{\s*font-family: '([^']+)'", fonts_scss)
css_family = m.group(1) if m else None
m2 = re.search(r"\$vapor-icon-font-family: '([^']+)'", fonts_scss)
var_family = m2.group(1) if m2 else None
m3 = re.search(r"export const iconFontFamily = '([^']+)'", ts_text)
ts_family = m3.group(1) if m3 else None

print(f'字体二进制内名: {family_ttf} | @font-face: {css_family} | scss 变量: {var_family} | icons.ts: {ts_family}')
if not (family_ttf == css_family == var_family == ts_family):
    fail.append('字体族名在各文件间不一致')
else:
    print('字体族名全链路一致 ✓')

print()
if fail:
    print('❌ 校验未通过:')
    for e in fail:
        print('  -', e)
    sys.exit(1)
print('✅ 全部校验通过')
