async function a() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
  } catch (e) {
    console.log("error:", e);
  }
}
a();
