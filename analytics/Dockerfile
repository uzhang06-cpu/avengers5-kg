# 构建上下文是项目根目录（复联5知识图谱）：
#   docker buildx build --platform linux/amd64 -f analytics/Dockerfile -t <镜像>:<tag> --push .
# 国内构建慢可以加 --build-arg PIP_INDEX_URL=https://pypi.tuna.tsinghua.edu.cn/simple
FROM python:3.12-slim

ARG PIP_INDEX_URL=https://pypi.org/simple
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PORT=8080 \
    WEB_DIR=/app/web

WORKDIR /app

COPY analytics/requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir --disable-pip-version-check -i "${PIP_INDEX_URL}" -r /app/requirements.txt

COPY analytics/server.py analytics/db.py analytics/query.py analytics/schema.sql analytics/queries.sql /app/
COPY analytics/admin.html /app/web/admin.html
COPY index.html /app/web/index.html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD python -c "import os,urllib.request; urllib.request.urlopen('http://127.0.0.1:'+os.environ.get('PORT','8080')+'/healthz', timeout=3)"

CMD ["python", "/app/server.py"]
