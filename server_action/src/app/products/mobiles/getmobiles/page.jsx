import { DBconnection } from "@/app/lib/config/connection";
import MobileModel from "@/app/model/mobile";

export default async function MobileProducts(params) {
  await DBconnection();
  const allMobiles = await MobileModel.find({});

  return (
    <>
      {allMobiles.map((items) => {
        return (
          <div key={items._id}>
            <div>MobileName:{items.title}</div>
            <div>MobileModel:{items.model}</div>
            <div>MobilePrice:{items.price}</div>
          </div>
        );
      })}
    </>
  );
}
