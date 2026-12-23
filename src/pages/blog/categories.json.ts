import { BLOG_CATEGORIES } from '../../lib/categories';

/** カテゴリの一覧を /blog/categories.json で公開する。dashboard がブログの編集画面と提出時のチェックで読む */
export const GET = () => Response.json(BLOG_CATEGORIES);
