"use client";
import { format } from "date-fns";
// Get activated service status for all clients
import { useRestaurant } from "../context/restaurant_context";

// For super admin only
export default function ServiceStatus() {
  const { restaurants } = useRestaurant();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <main className="flex flex-col w-full flex-1">
        <div className="flex flex-row">
          <h1 className="text-[25px] text-black font-bold flex-1">
            Service Status
          </h1>
        </div>
        <div className="w-full flex gap-3 mt-5 relative">
          <table cellPadding={0} cellSpacing={0} className="data-table w-full">
            <thead>
              <tr>
                <th>Sno</th>
                <th>Restaurant</th>
                <th>Location</th>
                <th>Created on</th>
                <th>Approved on</th>
                <th>Menu Updated</th>
                <th>GBP Connected</th>
                <th>Target Keywords</th>
                <th>Website Built</th>
                <th>Website Published</th>
                <th>Marketing Services</th>
                <th>Reviews Auto Reply</th>
                <th>GBP Posts</th>
                <th>Online Ordering</th>
                <th>Table Reservation</th>
                <th>Interactive Dining</th>
                <th>Loyalty Program</th>
                <th>Referral Rewards</th>
              </tr>
            </thead>
            <tbody>
              {restaurants.map((r, idx) => (
                <tr key={r.id}>
                  <td>{idx + 1}</td>
                  <td>{r.name}</td>
                  <td>{r.location}</td>
                  <td>{r.createdAt && format(r.createdAt, "dd-MM-yyyy")}</td>
                  <td>{r.createdAt && format(r.createdAt, "dd-MM-yyyy")}</td>
                  <td>
                    <p className="text-base font-bold text-fuviigreen">Yes</p>
                    {/* <p className="text-xs">on 07-10-2025</p> */}
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ||
                    r.name.toLowerCase().includes("haven") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        <p className="text-xs">on 18-10-2025</p>
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>Not set</td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>
                    <p className="text-base font-bold text-fuviired">No</p>
                  </td>
                  <td>
                    <p className="text-base font-bold text-fuviired">No</p>
                  </td>
                  <td>
                    <p className="text-base font-bold text-fuviired">No</p>
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                  <td>
                    {r.name.toLowerCase().includes("urant1") ? (
                      <>
                        <p className="text-base font-bold text-fuviigreen">
                          Yes
                        </p>
                        {/* <p className="text-xs">on 18-10-2025</p> */}
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold text-fuviired">No</p>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
