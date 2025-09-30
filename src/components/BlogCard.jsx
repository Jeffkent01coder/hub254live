import { NavLink } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-md hover:scale-[1.02]">
      <div
        className="h-32 bg-gray-200 dark:bg-gray-700"
        style={{
          backgroundImage: `url(${post.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="p-3">
        <div className="text-xs text-blue-600">{post.category}</div>
        <div className="text-sm font-medium">{post.title}</div>
        <div className="text-xs text-gray-500">{post.excerpt}</div>
        <NavLink
          to={`/blog/${post.id}`}
          className="block text-xs mt-2 underline"
        >
          Read more
        </NavLink>
      </div>
    </div>
  );
}
