# コミットメッセージのルール

必ず以下の形式でコミットメッセージを書くこと。

<gitmoji> <type>(<scope>): <summary>

## 基本ルール

- 日本語で書くこと
- Conventional Commits形式で書くこと
- 先頭に必ずgitmojiを1つ付けること
- summaryは短く、50文字以内を目安にすること
- 末尾に句点「。」は付けないこと
- 不明な場合は `chore` を使うこと

## よく使うgitmoji

- ✨ feat: 新機能
- 🐛 fix: バグ修正
- 📝 docs: ドキュメント
- ♻️ refactor: リファクタリング
- ✅ test: テスト
- 🎨 style: フォーマット修正
- 🔧 chore: 設定変更
- 🚀 perf: パフォーマンス改善
- 🔥 remove: 不要コード削除
- 🎉 init: 初回コミット・大規模な初期追加

## 例

- ✨ feat(auth): ログイン機能を追加
- 🐛 fix(cart): 合計金額の計算ミスを修正
- 📝 docs(readme): セットアップ手順を更新
- 🔧 chore(config): Copilot指示ファイルを追加
- 🎉 init(project): 初期構成を追加

## 大規模コミットの場合

初回コミット、プロジェクト雛形追加、大量ファイル追加など、変更範囲が広く単一の機能に分類しづらい場合は、以下を使用してよい。

🎉 init(project): 初期構成を追加

または

🔧 chore(project): プロジェクト構成を更新