import Faq from "./mini-comps/Faq";
import Hero from "./mini-comps/Hero";
import ReferralTwo from "./mini-comps/ReferralTwo";
import Referral from "./mini-comps/Referral";
import SuccessStory from "./mini-comps/SuccesStory";

export default function Homepage() {
    return (
        <div className="p-5 flex flex-col gap-20 pb-32">
            <Hero/>
            <Referral/>
            <ReferralTwo/>
            <SuccessStory/>
            <Faq/>
        </div>
    )
}