import { DBconnection } from "@/app/lib/config/connection";
import MobileModel from "@/app/model/mobile";
import React from "react";

const page = () => {
  const formheandler = async (data) => {
    "use server";
    await DBconnection();
    const title = data.get("title");
    const model = data.get("model");
    const price = data.get("price");
    console.log({ title, model, price });
    await MobileModel.create({ title: title, model: model, price: price });
    console.log("mobile data added sucessfully !");
  };

  return (
    <div>
      <form action={formheandler}>
        <h3>Mobile Name</h3>
        <input type="text" name="title" /> <hr />
        <h3>Mobile Model</h3>
        <input type="text" name="model" /> <hr />
        <h3>Mobile Price</h3>
        <input type="text" name="price" /> <hr />
        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default page;
