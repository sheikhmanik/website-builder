import Faq from "./mini-comps/Faq";
import Hero from "./mini-comps/Hero";
import WhatsApp from "./mini-comps/WhatsApp";
import Message from "./mini-comps/Message";
import SuccessStory from "./mini-comps/SuccesStory";

export default function Homepage() {
    return (
        <div className="p-5 flex flex-col gap-20 pb-32">
            <Hero/>
            <WhatsApp/>
            <Message/>
            <SuccessStory/>
            <Faq/>
        </div>
    )
}