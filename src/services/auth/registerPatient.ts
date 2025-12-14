/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

export const registerPatient = async (
  _currentState: any,
  formData: FormData
) => {
  try {
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      address: formData.get("address"),
    };

    const newFormData = new FormData();

    newFormData.append("data", JSON.stringify(data));

    const res = await fetch(
      `${process.env.VITE_BACKEND_URL}/user/create-patient`,
      {
        method: "POST",
        body: newFormData,
      }
    );

    const result = await res.json();
    console.log(res);
    return result;
  } catch (error) {
    console.log(error);

    return { error: "registration failed." };
  }
};
