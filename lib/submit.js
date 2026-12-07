export async function send(url, form) {
  const res = await fetch(url, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" },
  });
  return res.ok;
}
