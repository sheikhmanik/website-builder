import { FC } from "react";
// import { Bounce } from "react-activity";
type Props = {
  loading?: boolean;
  className?: string;
};

const BounceLoading: FC<Props> = ({ loading, className }) => {
  //if (!loading) return null;
  //   return <Bounce size={25} className={className ?? "text-white"} />;
  return (
    <div className="flex items-center justify-center space-x-2">
      <div
        className="w-2.5 h-2.5 bg-gray-700 rounded-full animate-bounceUpDown"
        style={{ animationDelay: "-0.32s" }}
      ></div>
      <div
        className="w-2.5 h-2.5 bg-gray-700 rounded-full animate-bounceUpDown"
        style={{ animationDelay: "-0.16s" }}
      ></div>
      <div className="w-2.5 h-2.5 bg-gray-700 rounded-full animate-bounceUpDown"></div>
    </div>
  );
};

export default BounceLoading;
