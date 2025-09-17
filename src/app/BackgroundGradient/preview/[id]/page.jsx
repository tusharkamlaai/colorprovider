"use client";
import { useSearchParams, useParams } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const preview = () => {
  const [copiedId, setCopiedId] = useState(null);
  const router = useRouter();

  const sp = useSearchParams();
  const params = useParams();

  let _id = params.id;

  const style = sp.get("style");
  const id = sp.get("id");
  const backgroundSize = sp.get("backgroundSize");
  const backgroundPosition = sp.get("backgroundPosition");
  const background = sp.get("background");
  const name = sp.get("name");
  const backgroundImage = sp.get("backgroundImage");
  const category = sp.get("category");
  const hex = sp.get("hex");
  console.log(hex, "sex");

  function extractText(node) {
    if (node == null || typeof node === "boolean") return "";
    if (typeof node === "string" || typeof node === "number")
      return String(node);
    if (Array.isArray(node)) return node.map(extractText).join("");

    if (React.isValidElement(node)) {
      return extractText(node.props?.children);
    }

    return "";
  }

  const previews = (
    <div>
      {background?.trim() && <p className="block">background:{background} </p>}
      {hex?.trim() && <p className="block">Hex Code:{hex} </p>}
      {backgroundSize?.trim() && (
        <p className="block">backgroundSize:{backgroundSize} </p>
      )}
      {backgroundPosition?.trim() && (
        <p className="block">backgroundPosition:{backgroundPosition} </p>
      )}
      {backgroundImage?.trim() && (
        <p className="block">backgroundImage:{backgroundImage} </p>
      )}
    </div>
  );

  const texts = React.Children.toArray(previews.props.children)
    .map((child) => extractText(child).trim())
    .filter(Boolean);

  const codeCopyHandle = () => {
    navigator.clipboard.writeText(texts.join("\n"));
    toast.success("Code copied to clipboard!");
    setCopiedId(_id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <>
      <div
        className="min-h-screen flex items-center justify-center bg-white fixed inset-0 p-4 z-50 "
        style={{
          backgroundImage: backgroundImage,
          backgroundSize: backgroundSize,
          backgroundPosition: backgroundPosition,
          ...(category
            ? { backgroundColor: background }
            : { background: background }),
          ...(background ? {} : { background: hex }),
        }}
      >
        <div
          className="w-[40%] h-[40%] rounded-2xl border border-white/20 bg-black/50  hover p-6 shadow-xl 
          "
        >
          <h3 className="text-lg font-semibold text-white">{name}</h3>
          <p className="mt-2 text-sm h-[60%] pt-1 overflow-y-auto border bg-black px-2 rounded-md pr-2 frosted-scroll block">
            {/* <span className="block text-white">Hx Code:{String(hex)}</span> */}
            {/* <span className="block text-white">
              background:{String(background)}
            </span> */}
            <span className="block text-white">
              {hex ? "Hx Code:" : ""}
              {hex.length < 0 ? "" : hex}
            </span>
            <span className="block text-white">
              {background ? "background:" : ""}
              {background.length < 0 ? "" : background}
            </span>
            <span className="block text-white">
              {backgroundSize ? "backgroundSize:" : ""}
              {backgroundSize.length < 0 ? "" : backgroundSize}
            </span>
            <span className="block text-white">
              {backgroundPosition ? "backgroundPosition:" : ""}
              {backgroundPosition.length < 0 ? "" : backgroundPosition}
            </span>
            <span className="block text-white">
              {backgroundImage ? "backgroundImage:" : ""}
              {backgroundImage.length < 0 ? "" : backgroundImage}
            </span>
          </p>
          <div className="justify-between flex ">
            <button
              onClick={codeCopyHandle}
              className="mt-4 rounded-lg bg-green-400 px-4 py-2  hover:bg-yellow-400 cursor-pointer"
            >
              {copiedId === _id ? "Copied!" : "Copy code"}
            </button>

            <button
              className="mt-4 rounded-lg bg-green-400 px-4 py-2  hover:bg-yellow-400 cursor-pointer"
              onClick={() => router.back()}
            >
              Back
            </button>
          </div>
        </div>
      </div>

      <Toaster position="bottom-center" reverseOrder={false} />
    </>
  );
};

export default preview;
