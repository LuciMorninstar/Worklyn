import Image from "next/image";
import profile from "../public/profile.png";
import { Dot, Verified } from "lucide-react";
import PostActions from "./PostActions";

const Post = () => {
  return (
    <div className="border border-gray-700 rounded-3xl px-3 pt-2">
      {/* 1st section -> owner profile */}
      <div className="flex flex-row gap-2">
        <div className="size-12 rounded-full overflow-hidden ">
          <Image
            src={profile}
            width={400}
            height={400}
            alt="profilePic"
            className="w-full h-full  object-cover object-center"
          />
        </div>
        <div className="flex flex-col gap-0">
          <div className="flex flex-row gap-1 items-center">
            <h3>Bibek Pandit</h3>
            <Verified className="text-green-500" />
          </div>
          <div className="flex flex-row gap-2">
            <h6>Software Enginner</h6>
            <span className="flex flex-row items-center">
              {" "}
              <Dot />
              <span>2h ago</span>
            </span>
          </div>
        </div>
      </div>
      {/* 1st section */}
      {/* 2nd section -> description*/}
      <div className="line-clamp-3 ">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi
          nesciunt tenetur earum id sequi assumenda provident tempora
          aspernatur, corrupti atque, officiis quo tempore. Laudantium
          recusandae, at adipisci, impedit tempore veniam illo, eveniet
          voluptatum minus explicabo modi! Porro ipsam similique accusamus
          facilis. Vel corrupti recusandae asperiores eius molestias ut dolore
          est necessitatibus repudiandae esse earum quisquam nam voluptatibus,
          excepturi aliquid eveniet!
        </p>
      </div>
      {/* 2nd section */}
      {/* 3rd section -> media */}
      <div className="max-h-[300px] lg:max-h-[400px] w-auto rounded-3xl overflow-hidden">
        <Image
          src={profile}
          height={600}
          width={600}
          alt="media"
          className="max-h-[300px] lg:max-h-[400px] w-auto"
        />
      </div>

      {/* postActions */}
      <PostActions />
      {/* postActions */}
    </div>
  );
};

export default Post;
