import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import StillFlowingWater from "./StillFlowingWater";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div>
      <div className="mb-12">
        <StillFlowingWater />
      </div>
      <ul className="divide-y divide-[#eee]">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/${post.slug}`}
            className="flex justify-between items-baseline py-3 group hover:no-underline"
          >
            <span className="text-[#1a1a1a] group-hover:underline">
              {post.metadata.title}
            </span>
            <time className="text-sm text-[#999] ml-4 shrink-0">
              {new Date(post.metadata.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </time>
          </Link>
        </li>
      ))}
      </ul>
    </div>
  );
}
