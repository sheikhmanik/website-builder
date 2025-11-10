import { format } from "date-fns";
import { FC, useState } from "react";
import StarRating from "../components/star_rating";
import Loading from "../components/loading";
import axios from "axios";
import { toast } from "react-toastify";
import { postGbpReviewReply, removeGbpReviewReply } from "@/api";
import { getKeywordAnalysis } from "../api";
import { useRestaurant } from "../context/restaurant_context";

type Props = {
  //accessToken: string | null;
  accountId: string;
  locationId: string;
  businessId: string;
  location: any;
  item: {
    reviewId: string;
    reviewer: {
      profilePhotoUrl: string;
      displayName: string;
    };
    reviewReply?: {
      comment: string;
      updateTime: string;
    };
    starRating: string;
    comment: string;
    createTime: string;
    updateTime: string;
    name: string;
  };
};

const GoogleReviewCard: FC<Props> = ({
  item,
  location,
  accountId,
  locationId,
  businessId,
}) => {
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState(item);
  const [replyContent, setReplyContent] = useState("");
  const { restaurant } = useRestaurant();

  const getRatingNumber = (rating: string) => {
    const ratingNumbers: Record<string, number> = {
      one: 1,
      two: 2,
      three: 3,
      four: 4,
      five: 5,
    };

    return ratingNumbers[rating.toLowerCase()] ?? 0;
  };

  const doGenerateReply = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getKeywordAnalysis(restaurant.brand.businessId);
    const keywords =
      resp?.reduce((acc: string[], kw: any) => {
        kw.TargetKeywords.forEach((it: any) => {
          acc.push(it.keyword);
        });
        return acc;
      }, []) || [];

    const { data } = await axios.post(
      `https://aiagent.fuvii.com/generate/review/reply`,
      {
        reviewer_name: review.reviewer.displayName,
        rating: getRatingNumber(review.starRating),
        review_text: review.comment,
        city: location?.storefrontAddress.locality,
        cuisine_type: "",
        highlight_dish: "",
        neighborhood: location?.storefrontAddress.locality,
        restaurant_name: location?.title,
        website_url: location?.websiteUri,
        keywords,
      }
    );
    //console.log(data);
    setReplyContent(data.reply);
    setLoading(false);
  };

  const doPostReply = async () => {
    if (!replyContent) return;

    const resp = confirm("Do you want to post this reply?");
    if (resp) {
      setLoading(true);
      // const url = `https://mybusiness.googleapis.com/v4/${review.name}/reply`;

      // const response = await axios.put(
      //   url,
      //   {
      //     comment: replyContent, // your reply
      //   },
      //   {
      //     headers: {
      //       Authorization: `Bearer ${accessToken}`,
      //       "Content-Type": "application/json",
      //     },
      //   }
      // );

      const response = await postGbpReviewReply({
        businessId,
        accountId,
        locationId,
        reviewId: review.name,
        comment: replyContent,
      });

      //console.log("Reply posted:", response.data);
      if (response?.comment) {
        setReplyContent("");
        setReview({ ...review, reviewReply: response.data });
        toast.success("Reply successfully posted");
      }
      setLoading(false);
    }
  };

  const doRemoveReply = async () => {
    const resp = confirm("Do you want to remove this reply?");
    if (resp) {
      setLoading(true);
      // const url = `https://mybusiness.googleapis.com/v4/${review.name}/reply`;

      // const response = await axios.delete(url, {
      //   headers: {
      //     Authorization: `Bearer ${accessToken}`,
      //   },
      // });

      await removeGbpReviewReply({
        businessId,
        accountId,
        locationId,
        reviewId: review.name,
      });

      setReview({ ...review, reviewReply: undefined });
      toast.success("Reply successfully removed");
      setLoading(false);
    }
  };

  return (
    <div
      key={review.reviewId}
      className="w-full p-4 border-solid border-[1px] border-[#bbb] rounded-md"
    >
      <p className="text-base font-medium">{review.reviewer.displayName}</p>
      <p className="text-xs">
        {format(new Date(review.createTime), "dd-MM-yyyy hh:mm a")}
      </p>
      <div className="mt-1">
        <StarRating value={getRatingNumber(review.starRating)} size={20} />
      </div>
      <p className="text-base mt-4">{review.comment}</p>
      {review.reviewReply && review.reviewReply?.comment && (
        <div className="bg-fuviiblue/30 p-4 rounded-md mt-2">
          <p className="text-xs text-black/50">
            {format(
              new Date(review.reviewReply.updateTime),
              "dd-MM-yyyy hh:mm a"
            )}
          </p>
          <p className="text-sm mt-1">{review.reviewReply.comment}</p>
          <div className="flex flex-row items-center mt-2">
            <button
              onClick={() => doGenerateReply()}
              className="flex-1 text-sm text-fuviiblue underline cursor-pointer"
            >
              Edit Reply
            </button>
            <button
              onClick={() => doRemoveReply()}
              className="flex-1 text-sm text-fuviired underline cursor-pointer"
            >
              Delete Reply
            </button>
          </div>
        </div>
      )}
      {replyContent && (
        <div className="bg-fuviigreen/30 rounded-md p-3 mt-2.5">
          <p className="text-sm font-medium underline">AI Generated Reply:</p>
          <p className="text-base mt-1">{replyContent}</p>
          <div className="flex flex-row items-center mt-3 gap-3">
            <button
              className="flex-1 text-sm text-fuviiblue underline"
              onClick={() => doGenerateReply()}
            >
              Re-generate Content
            </button>
            <button
              onClick={() => doPostReply()}
              className="flex-1 bg-fuviigreen text-sm font-medium text-white rounded-md py-2.5"
            >
              Post Reply
            </button>
          </div>
        </div>
      )}
      {!review.reviewReply?.comment && (
        <button
          onClick={() => doGenerateReply()}
          className="w-full bg-fuviiblue text-base font-medium text-white py-2.5 rounded-md mt-3"
        >
          Generate a Reply
        </button>
      )}

      <Loading loading={loading} />
    </div>
  );
};

export default GoogleReviewCard;
