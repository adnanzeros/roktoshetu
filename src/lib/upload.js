export async function upload(file) {
  const body = new FormData(); body.append("image", file);
  const j = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body }).then((r) => r.json());
  if (!j.success) throw new Error("Image upload failed: " + (j.error?.message || "check NEXT_PUBLIC_IMGBB_KEY"));
  return j.data.url;
}
