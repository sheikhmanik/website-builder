import { useRestaurant } from "@/context/restaurant_context";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Loading from "../../dashboard/components/loading";
import { getGbpAccounts, getGbpLocations, saveGbpLocations } from "@/api";

export default function GbpSetup() {
  const [loading, setLoading] = useState(false);
  const { restaurant, restaurants } = useRestaurant();
  const [accounts, setAccounts] = useState<
    {
      name: string;
      accountName: string;
      type: string;
      verificationState: string;
    }[]
  >([]);
  const [accountId, setAccountId] = useState("");
  const [locations, setLocations] = useState<
    {
      name: string;
      title: string;
    }[]
  >([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const params = useSearchParams();
  const code = params.get("code");

  useEffect(() => {
    if (!code) return;
    if (code == "undefined") {
      window.close();
      return;
    }
    doGetAccounts();
  }, [code]);

  useEffect(() => {
    if (!accountId) return;
    doGetLocations();
  }, [accountId]);

  const doGetAccounts = async () => {
    if (!code) return;
    setLoading(true);
    let businessId = restaurant?.brand.businessId;
    if (!businessId) {
      businessId = restaurants[0]?.brand.businessId;
    }
    console.log(restaurant, restaurants);
    const resp = await getGbpAccounts(code, businessId);
    setAccounts(resp.accounts || []);
    setLoading(false);
  };

  const doGetLocations = async () => {
    if (!code || !accountId) return;
    setLoading(true);
    let businessId = restaurant?.brand.businessId;
    if (!businessId) {
      businessId = restaurants[0]?.brand.businessId;
    }
    const resp = await getGbpLocations(businessId, accountId);
    setLocations(resp.locations || []);
    setLoading(false);
  };

  const doSaveGbp = async () => {
    setLoading(true);
    setLoading(true);
    let businessId = restaurant?.brand.businessId;
    if (!businessId) {
      businessId = restaurants[0]?.brand.businessId;
    }
    await saveGbpLocations({
      businessId,
      accountId,
      accountName: accounts.find((a) => a.name == accountId)?.accountName,
      locationIds: selectedLocations
        .map((l) => {
          return locations.find((loc) => loc.name == l);
        })
        .filter((l) => l !== undefined) as { name: string; title: string }[],
    });
    setLoading(false);
    // all completed
    window.close();
  };

  return (
    <div className="w-full p-5">
      <img src="/images/fuvii.png" alt="Fuvii Logo" className="h-10 mb-4" />
      <h4 className="text-lg font-medium">
        Setup Your Google Business Profile Account
      </h4>
      <div className="mt-5">
        {accounts.length > 0 && (
          <div className="mt-5">
            <p className="text-base font-medium">Choose an Account to Manage</p>
            <div className="mt-5 flex flex-row flex-wrap gap-5">
              {accounts.map((ac) => (
                <div
                  key={ac.accountName}
                  className="w-[30%] max-w-[400px] p-5 border-solid border-[1px] border-[#aaa] rounded-md"
                >
                  <p className="text-sm">Account Name:</p>
                  <h2 className="text-lg font-medium">{ac.accountName}</h2>
                  <p className="text-xs font-medium mt-1">
                    {ac.verificationState}
                  </p>
                  {accountId == ac.name ? (
                    <button className="w-full py-2 bg-black text-white font-medium text-base rounded-md mt-3">
                      Selected Account
                    </button>
                  ) : (
                    <button
                      onClick={() => setAccountId(ac.name)}
                      className="w-full py-2 bg-fuviiblue text-white font-medium text-base rounded-md mt-3"
                    >
                      Select this Account
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {locations.length > 0 && (
        <div className="mt-5">
          <p className="text-base font-medium">
            Choose a Location / GBP Account to Create GBP Post
          </p>
          <div className="mt-5 flex flex-row flex-wrap gap-5">
            {locations.map((ac) => (
              <div
                key={ac.name}
                className="w-[30%] max-w-[400px] p-5 border-solid border-[1px] border-[#aaa] rounded-md"
              >
                <p className="text-sm">Location / Account Name:</p>
                <h2 className="text-lg font-medium">{ac.title}</h2>
                {selectedLocations?.includes(ac.name) ? (
                  <button
                    onClick={() =>
                      setSelectedLocations((prev) =>
                        prev.filter((name) => name != ac.name)
                      )
                    }
                    className="w-full py-2 bg-black text-white font-medium text-base rounded-md mt-3"
                  >
                    Remvoe Location
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      setSelectedLocations(() => [
                        ...selectedLocations,
                        ac.name,
                      ])
                    }
                    className="w-full py-2 bg-fuviiblue text-white font-medium text-base rounded-md mt-3"
                  >
                    Select this Location
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedLocations.length > 0 && (
        <button
          onClick={() => doSaveGbp()}
          className="w-full py-2.5 rounded-md mt-5 bg-fuviiblue text-lg font-medium text-white"
        >
          Submit
        </button>
      )}
      <Loading loading={loading} />
    </div>
  );
}
