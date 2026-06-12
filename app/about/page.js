"use client";

import { useActionState } from "react";
import Button from "../../components/Button";

async function handleSubmit(prevState, formData) {
  const name = formData.get("name");

  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });

  return {
    name,
  };
}

export default function Page() {
  const [state, action, isPending] = useActionState(handleSubmit, {
    name: "",
  });

  return (
    <div>
      <h1>About Page</h1>

      <form action={action}>
        <input type="text" name="name" placeholder="Nhập tên" />

        <Button label="Lưu" />

        {isPending && <p>Loading...</p>}

        <h2>{state.name}</h2>
      </form>
    </div>
  );
}
