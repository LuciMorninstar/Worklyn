import { Bookmark, Heart, MessageCircle } from "lucide-react";
import React from "react";
import { LucideIcon } from "lucide-react";

interface PostAction {
  icon: LucideIcon;
  title: string;
}

const postActions: PostAction[] = [
  {
    icon: Heart,
    title: "Like",
  },
  {
    icon: MessageCircle,
    title: "Comment",
  },
  {
    icon: Bookmark,
    title: "Bookmark",
  },
];

const PostActions = () => {
  return (
    <div className="w-full flex flex-row border-t border-gray-300 px-4 lg:px-6  py-2 lg:py-3  rounded-sm mt-2 ">
      {postActions.map((action) => {
        const Icon = action.icon;
        return (
          <div
            key={action?.title}
            className="flex flex-1 items-center justify-center flex-row gap-1 lg:gap-2"
          >
            <Icon />
            <span className="hidden lg:block">{action?.title}</span>
          </div>
        );
      })}
    </div>
  );
};

export default PostActions;
