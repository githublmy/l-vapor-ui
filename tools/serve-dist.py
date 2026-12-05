"""本地静态服务器：把 VitePress 构建产物按 /vapor-ui/ 前缀提供，用于布局验证。

用法：python tools/serve-dist.py <dist 目录> <端口>
"""
import http.server
import os
import socketserver
import sys


class Handler(http.server.SimpleHTTPRequestHandler):
    """把请求路径前缀 /vapor-ui/ 映射到 dist 目录。"""

    def translate_path(self, path):
        path = path.split('?', 1)[0].split('#', 1)[0]
        if path.startswith('/vapor-ui/'):
            path = path[len('/vapor-ui'):]
        return super().translate_path(path)

    def log_message(self, fmt, *args):
        pass  # 静默，避免刷屏


def main():
    dist = sys.argv[1]
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 4173
    os.chdir(dist)
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(('127.0.0.1', port), Handler) as httpd:
        print(f'serving {dist} on http://127.0.0.1:{port}/vapor-ui/', flush=True)
        httpd.serve_forever()


if __name__ == '__main__':
    main()
