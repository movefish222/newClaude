#!/bin/bash

# 批量调整 Markdown 链接，去掉 .md 后缀以适配 VitePress

docs_dir="C:/Users/27054/Desktop/newClaude/website/docs"

for file in "$docs_dir"/*.md; do
    if [ -f "$file" ]; then
        echo "处理: $(basename "$file")"

        # 替换 .md 链接为无后缀链接
        sed -i 's/\(\[.*\]\)(\([^)]*\)\.md)/\1(\2)/g' "$file"

        # 替换相对路径 ../docs/ 为 /docs/
        sed -i 's|\.\./docs/|/docs/|g' "$file"

        # 替换 ./docs/ 为 /docs/
        sed -i 's|\./docs/|/docs/|g' "$file"

        # 替换 docs/ 为 /docs/ (确保绝对路径)
        sed -i 's|](docs/|](/docs/|g' "$file"
    fi
done

echo "链接调整完成！"
