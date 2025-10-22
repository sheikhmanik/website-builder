export default function AcocuntNotApproved() {
  return (
    <div className="fixed w-full h-dvh left-0 top-0 flex flex-col lg:flex-row gap-5">
      <div className="bg-fuviiblue flex-1 flex items-center justify-center">
        <img
          src="/images/logo_white.svg"
          alt="Fuvii"
          width={100}
          height={100}
          className="w-[60px] py-4 sm:py-0 sm:w-[40%] h-auto"
        />
      </div>
      <div className="sm:flex-[2.5] h-full flex items-center justify-center">
        <div>
          <h2 className="text-xl font-medium">Dashboard Access Pending</h2>
          <p className="text-base mt-2 w-[80%]">
            It looks like your account hasn&apos;t been approved yet. Once
            you&apos;re approved, you&apos;ll be able to view all dashboard
            insights.
          </p>
          <p className="text-base mt-2 w-[80%]">
            One of our technical support person will contact you shortly, to
            setup your account.
          </p>
          <p className="text-base mt-2 w-[80%]">
            If you have any other queries, please contact Mr.Syed @{" "}
            <span className="font-medium">+91 91766 55717</span>
          </p>
        </div>
      </div>
    </div>
  );
}
