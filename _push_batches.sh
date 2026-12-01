#!/bin/bash
cd /d/jh2611 || exit 1
export GIT_TERMINAL_PROMPT=0

echo "=== 撤销大提交，回到工作区（文件不丢）==="
git reset --soft HEAD~1 || exit 1
git reset || exit 1
echo "工作区改动数: $(git status --short | wc -l)"
echo ""

push_with_retry() {
  local label="$1"
  for attempt in 1 2 3; do
    echo "  推送[$label] 第$attempt次..."
    if timeout 300 git push origin master 2>&1 | tail -3; then
      local rc=${PIPESTATUS[0]}
      if [ "$rc" = "0" ]; then echo "  [$label] 推送成功"; return 0; fi
    fi
    echo "  [$label] 失败，等待10秒重试..."
    sleep 10
  done
  echo "  [$label] 三次失败，中止"
  return 1
}

echo "=== 第一批：所有非视频文件（HTML/JS/封面/文档）==="
git add -A ':!*.mp4' || exit 1
echo "暂存文件数: $(git diff --cached --name-only | wc -l)"
git commit -m "更新页面与数据文件（不含视频）" -q || exit 1
push_with_retry "页面文件" || exit 1
echo ""

echo "=== 分批推送视频（8组）==="
i=0
while IFS= read -r line; do
  i=$((i+1))
  IFS='|' read -ra files <<< "$line"
  cmd=(git add --)
  for f in "${files[@]}"; do cmd+=("$f"); done
  "${cmd[@]}" || exit 1
  echo "组$i: $(git diff --cached --name-only | wc -l) 个文件待提交"
  git commit -m "视频批量上传 第$i组" -q || exit 1
  push_with_retry "视频组$i" || exit 1
done < _video_groups.txt

echo ""
echo "=== 全部完成，最终校验 ==="
echo "本地最新: $(git log -1 --format='%h %s')"
echo "领先远端: $(git rev-list --count origin/master..master 2>/dev/null || echo 0) 个提交"
echo "工作区改动: $(git status --short | wc -l)"
