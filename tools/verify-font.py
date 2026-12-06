import json, struct, os, hashlib

# 仓库根：以脚本所在 tools/ 目录的上一级为准，跨机器通用
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, 'uni_modules', 'vapor-ui', 'static')
# 图标清单源：与 tools/build-icons.js 使用同一份（static 下不再放 iconfont.json）
JSON_SRC = os.path.join(ROOT, 'tools', 'icons', 'iconfont.json')
# 从 iconfont.cn「下载至本地」取得的字体目录（机器相关，可用环境变量覆盖）
THEIRS = os.environ.get('VAPOR_ICONFONT_SRC', r'C:\Users\lumengyu\Desktop\download\font_5258894_y6hpork1e4i')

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
    return codes, tables

def font_name(path):
    with open(path, 'rb') as f:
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
    found = []
    for i in range(count):
        rec = noff + 6 + i * 12
        pid, eid, lid, nid, ln, off = struct.unpack('>HHHHHH', data[rec:rec+12])
        if nid == 4:
            raw = data[noff+strOff+off: noff+strOff+off+ln]
            try:
                found.append(raw.decode('utf-16-be') if pid == 3 else raw.decode('latin1'))
            except Exception:
                pass
    return found

def sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(65536), b''):
            h.update(chunk)
    return h.hexdigest()

mine = os.path.join(BASE, 'vapor-icons.ttf')
theirs = os.path.join(THEIRS, 'iconfont.ttf')

cm, tm = read_cmap(mine)
ct, tt = read_cmap(theirs)
print('=== 我拉的 ttf ===')
print('  表:', sorted(tm.keys()))
print('  私用区码点:', len([c for c in cm if 0xE000 <= c <= 0xF8FF]))
print('  name(4):', font_name(mine))
print('=== 你下载的 ttf ===')
print('  表:', sorted(tt.keys()))
print('  私用区码点:', len([c for c in ct if 0xE000 <= c <= 0xF8FF]))
print('  name(4):', font_name(theirs))
print('码表一致:', cm == ct)
print('sha 我:', sha(mine)[:16], ' sha 你:', sha(theirs)[:16])

with open(JSON_SRC, encoding='utf-8') as f:
    meta = json.load(f)
mapped = {int(g['unicode'], 16) for g in meta['glyphs']}
print('JSON 映射码点:', len(mapped))
for label, codes in (('我拉的', cm), ('你下载的', ct)):
    miss = mapped - codes
    extra = {c for c in codes if 0xE000 <= c <= 0xF8FF} - mapped
    print(f'{label}: 缺 {len(miss)} 多 {len(extra)} -> {"OK" if not miss and not extra else "MISMATCH"}')
    if miss:
        print('   缺:', sorted('U+%04X' % c for c in miss)[:12])
