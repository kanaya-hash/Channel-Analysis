"""Tiny no-cache static server for local dev.
Same behavior as `python3 -m http.server` but tells the browser not to cache.
"""
import http.server
import os
import sys

# Always serve from the directory this script lives in
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    httpd = http.server.HTTPServer(("", port), NoCacheHandler)
    print(f"No-cache server running on http://localhost:{port}/")
    httpd.serve_forever()
