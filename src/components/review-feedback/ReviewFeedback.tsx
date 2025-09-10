import Faq from "./mini-comps/Faq";
import Hero from "./mini-comps/Hero";
import ManagementTwo from "./mini-comps/Feedback";
import Management from "./mini-comps/Management";
import SuccessStory from "./mini-comps/SuccesStory";

export default function Homepage() {
    return (
        <div className="p-5 flex flex-col gap-20 pb-32">
            <Hero/>
            <Management/>
            <ManagementTwo/>
            <SuccessStory/>
            <Faq/>
        </div>
    )
}