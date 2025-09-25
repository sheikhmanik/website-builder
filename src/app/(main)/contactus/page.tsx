"use client";
import axios from "axios";
import Link from "next/link";
import { useState } from "react";

export default function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  const doHandleForm = async () => {
    alert("Your request has been sent. Thank you.");
    const { data } = await axios.post(`https://api.fuvii.com/contactus/form`, {
      name,
      email,
      phone,
      comment,
    });

    setName("");
    setEmail("");
    setPhone("");
    setComment("");
  };

  return (
    <div className="w-[90%] mx-auto">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <div className="flex flex-col sm:flex-row items-start gap-10 mt-5">
        <div className="flex-1">
          <h2 className="text-base font-semibold">Registred Address:</h2>
          <p className="text-base">
            Edlar Business Service Private Limited
            <br />
            34, Marutham Street, Fathima Nagar,
            <br />
            Valasaravakkam, Chennai - 600087, India
            <br />
            Email: <strong>syed@fuvii.com</strong>
            <br />
            Phone: <strong>+91 - 91766 55717</strong>
          </p>
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold">Get in touch</h2>
          <p>
            Have any questions? Write to us on{" "}
            <Link
              className="text-fuviiblue underline"
              href={"mailto:syed@fuvii.com"}
            >
              syed@fuvii.com
            </Link>{" "}
            or fill the form below
          </p>

          <div className="mt-5">
            <form
              method="post"
              action=""
              onSubmit={(e) => {
                e.preventDefault();
                doHandleForm();
              }}
              className="flex flex-col gap-5"
            >
              <div>
                <p className="text-sm">Your Name</p>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-solid border-[1px] border-[#bbb] rounded-md p-3 text-base mt-1 w-full max-w-[450px]"
                />
              </div>
              <div>
                <p className="text-sm">Your Email</p>
                <input
                  type="text"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-solid border-[1px] border-[#bbb] rounded-md p-3 text-base mt-1 w-full max-w-[450px]"
                />
              </div>
              <div>
                <p className="text-sm">Your Phone</p>
                <input
                  type="text"
                  placeholder="Your Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="border-solid border-[1px] border-[#bbb] rounded-md p-3 text-base mt-1 w-full max-w-[450px]"
                />
              </div>
              <div>
                <p className="text-sm">Your Comment</p>
                <textarea
                  placeholder="Your Comment"
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="border-solid border-[1px] border-[#bbb] rounded-md p-3 text-base mt-1 w-full max-w-[450px]"
                ></textarea>
              </div>
              <button className="w-full bg-fuviiblue text-base font-semibold text-white  max-w-[450px] rounded-md py-2.5">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
