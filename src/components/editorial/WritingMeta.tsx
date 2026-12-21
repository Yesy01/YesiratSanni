import { formatPublicationDate, type BlogPost } from "@/data/blog";

export function WritingMeta({ publishedAt, topics, author }: Pick<BlogPost, "publishedAt" | "topics"> & { author?: string }) {
  return (
    <ul className="writing-meta interior-meta" role="list">
      {author && <li>{author}</li>}
      {publishedAt && <li><time dateTime={publishedAt}>{formatPublicationDate(publishedAt)}</time></li>}
      {topics.map((topic) => <li key={topic}>{topic}</li>)}
    </ul>
  );
}
