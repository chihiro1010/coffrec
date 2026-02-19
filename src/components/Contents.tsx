import { useCallback, useEffect } from "react";
import DripItem from "./DripItem";
import { useDispatch } from "react-redux";
import { useSelector } from "../reducer/store";
import { get } from "../reducer/dripDataSlice";
import homeLogoImg from "../assets/home.webp";
import { db } from "../db";

const Contents: React.FC = () => {
  const dispatch = useDispatch();
  const dripDataList: DripItem[] = useSelector(
    (state) => state.dripData.retentionDataArgs
  );
  const isDialogClosed: boolean = useSelector(
    (state) => state.dialog.isMessageDialogDisplay
  );
  const getData = useCallback(async () => {
    const items = await db.dripItems.toArray();
    dispatch(get(items));
  }, [dispatch]);

  useEffect(() => {
    getData();
  }, [getData, isDialogClosed]);

  return (
    <>
      {dripDataList.length === 0 ? (
        <div className="mx-auto mt-16 flex h-[65vh] w-[calc(100%-2rem)] max-w-sm flex-col items-center justify-center rounded-2xl border border-[#eedfd8] bg-white/80 p-6 text-center shadow-sm">
          <img className="h-20 w-20" src={homeLogoImg} alt="home-logo" />
          <h1 className="mt-5 text-xl font-semibold text-main">最初の一杯を淹れましょう。</h1>
          <p className="mt-2 text-sm text-[#9d8577]">
            記録を始めると、あなた好みのレシピをすぐ振り返れます。
          </p>
        </div>
      ) : (
        <article className="mx-auto flex w-full max-w-[24rem] flex-col items-center px-4 pb-36 pt-3">
          {dripDataList.map((item) => (
            <DripItem key={item.createdDateTime} dripItem={item} />
          ))}
        </article>
      )}{" "}
    </>
  );
};

export default Contents;
