import dripImage from "../assets/home.webp";
import deleteImg from "../assets/delete.png";
import { modalUpdateMode } from "../reducer/dripDataSlice";
import { useDispatch } from "react-redux";

import { displayModal } from "../reducer/modalSlice";
import { displayActionDialog } from "../reducer/dialogSlice";

const DripItem: React.FC<DripItemProps> = ({ dripItem }) => {
  const dispatch = useDispatch();

  const deleteActionItem: ProcessingMaterial = {
    dripItem,
    actionType: "delete",
  };

  return (
    <>
      <section className="relative w-full">
        <div className="relative my-2 w-full rounded-xl border border-[#ecdcd4] border-l-8 border-l-main bg-white px-3 py-3 text-left text-main shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
          <button
            onClick={() => {
              dispatch(modalUpdateMode(dripItem));
              dispatch(displayModal("update"));
            }}
          >
            <h3 className="absolute right-2 top-1 text-xs text-[#a88f82]">
              {dripItem.createdDateTime}
            </h3>
            <div className="inline-flex flex-row items-center text-start">
              <img src={dripImage} alt="抽出アイコン" className="h-14 w-13" />
              <h1 className="ml-2 mt-2 w-[16.5rem] break-words text-lg font-bold leading-tight">
                {dripItem.beanBrand}
              </h1>
            </div>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(displayActionDialog(deleteActionItem));
            }}
            className="absolute bottom-1 right-2 rounded-md p-1 text-right transition hover:bg-[#f6ece7]"
          >
            <img src={deleteImg} alt="削除ボタン" className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  );
};

export default DripItem;
