# Convert binary .glb into self-contained glTF JSON (buffer embedded as data URI).
# Used only for hosts that cannot serve .glb (e.g. the in-chat preview).
import json, struct, base64, sys, pathlib
for f in sys.argv[1:]:
    b = pathlib.Path(f).read_bytes()
    magic, ver, length = struct.unpack_from('<4sII', b, 0)
    assert magic == b'glTF'
    off = 12; js = None; binc = b''
    while off < length:
        clen, ctype = struct.unpack_from('<I4s', b, off); off += 8
        chunk = b[off:off + clen]; off += clen
        if ctype == b'JSON': js = json.loads(chunk)
        elif ctype == b'BIN\x00': binc = chunk
    js['buffers'][0]['uri'] = 'data:application/octet-stream;base64,' + base64.b64encode(binc).decode()
    out = pathlib.Path(f).with_suffix('.json')
    out.write_text(json.dumps(js, separators=(',', ':')))
    pathlib.Path(f).unlink()
    print(out.name, out.stat().st_size)
