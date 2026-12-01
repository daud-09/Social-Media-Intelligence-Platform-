"use client";

import { useEffect, useState } from "react";

export default function WhatsAppStatusPage() {
  const [title, setTitle] = useState("My Social Media Post");
  const [description, setDescription] = useState(
    "Welcome! Check out our latest update."
  );
  const [link, setLink] = useState("https://example.com");
  const [contactNumber, setContactNumber] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const preview = URL.createObjectURL(imageFile);
    setImagePreview(preview);

    return () => URL.revokeObjectURL(preview);
  }, [imageFile]);

  const shareText = `${title}\n\n${description}\n\n${link}`;

  function shareOnWhatsApp() {
    const phone = contactNumber.replace(/\D/g, "");

    if (!phone) {
      alert("Please enter the contact number with country code.");
      return;
    }

    if (phone.length < 8 || phone.length > 15) {
      alert("Please enter a valid number with country code.");
      return;
    }

    if (!/^https?:\/\/.+/i.test(link.trim())) {
      alert("Please enter a valid website link starting with https://");
      return;
    }

    const whatsappUrl =
      `https://wa.me/${phone}?text=${encodeURIComponent(shareText)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setMessage(
      "WhatsApp chat opened. Attach your image in that chat, then press Send."
    );
  }

  function downloadImage() {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = imageFile.name || "social-media-image";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setMessage("Image download started. Attach it in the WhatsApp chat.");
      return;
    }

    if (imageUrl.trim()) {
      const anchor = document.createElement("a");
      anchor.href = imageUrl.trim();
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.click();
      setMessage(
        "Image link opened. If it does not download, save the image from the opened page."
      );
      return;
    }

    alert("Please upload an image or enter an image URL first.");
  }

  async function copyPostText() {
    try {
      await navigator.clipboard.writeText(shareText);
      setMessage("Post text copied successfully.");
    } catch {
      alert("Copy failed. Please copy the text manually.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green-600">
            SocialInsight · Publishing Tools
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">
            WhatsApp Post Studio
          </h1>
          <p className="mt-3 max-w-2xl text-slate-500">
            Create your post, select an image, and share it with a specific
            WhatsApp contact.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold">Create Your Post</h2>

            <label className="mb-2 block text-sm font-medium">
              Post Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter post title"
              className="mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
            />

            <label className="mb-2 block text-sm font-medium">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Write your description"
              className="mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
            />

            <label className="mb-2 block text-sm font-medium">
              Website Link
            </label>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://yourwebsite.com"
              className="mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
            />

            <label className="mb-2 block text-sm font-medium">
              Contact Number (with country code)
            </label>
            <input
              type="tel"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="e.g. 923001234567"
              className="mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
            />
            <p className="-mt-3 mb-5 text-xs text-slate-500">
              Pakistan example: 923001234567 — omit the plus sign and the
              leading zero.
            </p>

            <label className="mb-2 block text-sm font-medium">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (file && !file.type.startsWith("image/")) {
                  alert("Please select an image file.");
                  e.target.value = "";
                  return;
                }

                setImageFile(file || null);
                setImageUrl("");
                setMessage("");
              }}
              className="mb-4 block w-full rounded-xl border border-slate-300 p-3 text-sm"
            />

            <label className="mb-2 block text-sm font-medium">
              Or enter a public Image URL (optional)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                setImageFile(null);
                setMessage("");
              }}
              placeholder="https://example.com/image.jpg"
              className="mb-6 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
            />

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={shareOnWhatsApp}
                className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
              >
                Open WhatsApp Chat
              </button>

              <button
                type="button"
                onClick={downloadImage}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100"
              >
                Download Image
              </button>

              <button
                type="button"
                onClick={copyPostText}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100"
              >
                Copy Post Text
              </button>
            </div>

            {message && (
              <p
                role="status"
                className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-800"
              >
                {message}
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Live Preview</h2>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Preview
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              {imagePreview || imageUrl.trim() ? (
                <img
                  src={imagePreview || imageUrl}
                  alt="Post preview"
                  className="h-64 w-full bg-slate-100 object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center bg-slate-100 text-slate-400">
                  Select an image to preview it
                </div>
              )}

              <div className="space-y-3 p-5">
                <h3 className="break-words text-xl font-bold">
                  {title || "Your post title"}
                </h3>
                <p className="whitespace-pre-wrap break-words text-slate-600">
                  {description || "Your post description"}
                </p>
                <p className="break-all text-sm text-blue-600">
                  {link || "Your website link"}
                </p>
              </div>
            </div>

  
          </section>
        </div>
      </div>
    </main>
  );
}