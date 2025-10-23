"use client";

import { useEffect, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import Loading from "../components/loading";
import axios from "axios";
import Link from "next/link";
import { format } from "date-fns";
import Modal from "../components/modal";
import { toast } from "react-toastify";
import ItemNotes from "../../interactive-dining/demo/order/cart/item_notes";

export default function AdminCrm() {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<any>([]);
  const [activeItem, setActiveItem] = useState<any>(null);
  const [viewFeatures, setViewFeatures] = useState(false);
  const [viewReviews, setViewReviews] = useState(false);

  const [showAddContact, setShowAddNewContact] = useState(false);
  const [contactId, setContactId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");

  const [showAddAction, setShowAddAction] = useState(false);
  const [actionName, setActionName] = useState("");
  const [actionContact, setActionContact] = useState("");
  const [notes, setNotes] = useState("");

  const [showUpdateStatus, setShowUpdateStatus] = useState(false);
  const [itemStatus, setItemStatus] = useState("");
  const [stausNotes, setStatusNotes] = useState("");

  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadCrmData();
  }, [restaurant]);

  const loadCrmData = async () => {
    setLoading(true);
    const { data } = await axios.post(
      "https://api.fuvii.com/admin/crm/list",
      {}
    );
    setItems(data);
    setLoading(false);
  };

  const doUpsertContact = async () => {
    if (!activeItem) return;
    setLoading(true);
    const { data } = await axios.post(
      "https://api.fuvii.com/admin/crm/contact/upsert",
      {
        itemId: activeItem.id,
        id: contactId,
        name,
        email,
        contact,
        role,
      }
    );
    if (data) {
      setContactId(null);
      setName("");
      setContact("");
      setEmail("");
      setRole("");
      setShowAddNewContact(false);
      toast.success("Contact successfully updated");
      setItems(
        items.map((item: any) => {
          if (item.id == data.id) {
            return data;
          }
          return item;
        })
      );
      setActiveItem(data);
    }
    setLoading(false);
  };

  const doUpsertCommunication = async () => {
    if (!activeItem) return;
    setLoading(true);
    const { data } = await axios.post(
      "https://api.fuvii.com/admin/crm/communication/upsert",
      {
        itemId: activeItem.id,
        actionName,
        actionContact,
        notes,
      }
    );
    if (data) {
      setActionName("");
      setActionContact("");
      setNotes("");
      setShowAddAction(false);
      toast.success("Changes successfully updated");
      setItems(
        items.map((item: any) => {
          if (item.id == data.id) {
            return data;
          }
          return item;
        })
      );
      setActiveItem(data);
    }
    setLoading(false);
  };

  const doUpsertStatus = async () => {
    if (!activeItem) return;
    setLoading(true);
    const { data } = await axios.post(
      "https://api.fuvii.com/admin/crm/status/upsert",
      {
        itemId: activeItem.id,
        status: itemStatus,
        notes: ItemNotes,
      }
    );
    if (data) {
      setItemStatus("");
      setStatusNotes("");
      setShowUpdateStatus(false);
      toast.success("Changes successfully updated");
      setItems(
        items.map((item: any) => {
          if (item.id == data.id) {
            return data;
          }
          return item;
        })
      );
      setActiveItem(data);
    }
    setLoading(false);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold">Admin Restaurant CRM</h3>
      <div className="mt-2">
        <input
          type="text"
          placeholder="Type to search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="text-base border-solid border-[1px] border-[#ccc] rounded-md w-[50%] p-3"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-5 mt-5">
        <table cellPadding={0} cellSpacing={0} className="w-full data-table">
          <thead>
            <tr>
              <th>Sno</th>
              <th>Restautant</th>
              <th>Location</th>
              <th>City</th>
              <th>Ratings</th>
              <th>Reviews Count</th>
              <th>Store Status</th>
              <th>CRM Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          {items.length == 0 && (
            <tbody>
              <tr>
                <td colSpan={9}>
                  <p className="text-lg">No items found at this moment</p>
                </td>
              </tr>
            </tbody>
          )}
          {items
            .filter(
              (item: any) =>
                !query ||
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.location.toLowerCase().includes(query.toLowerCase())
            )
            .map((item: any, idx: number) => (
              <tbody key={item.id}>
                <tr>
                  <td>{idx + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.location}</td>
                  <td>{item.city}</td>
                  <td>{item.ratings}</td>
                  <td>{item.reviewCount}</td>
                  <td>{item.storeStatus}</td>
                  <td>{item.crmStatus}</td>
                  <td>
                    <button
                      onClick={() => setActiveItem(item)}
                      className="text-xs text-fuviiblue underline"
                    >
                      View / Update
                    </button>
                  </td>
                </tr>
                {activeItem?.id == item.id && (
                  <tr>
                    <td colSpan={9}>
                      <div className="flex flex-row gap-5">
                        <div className="flex-1">
                          <p className="text-sm">
                            <strong>Address:</strong>
                            <br />
                            {item.address}
                          </p>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <strong>Store Contact:</strong>
                            <br />
                            {item.phone}
                          </p>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <strong>Website:</strong>
                            <br />
                            {item.website && (
                              <Link
                                className="underline"
                                target="_blank"
                                href={
                                  (item.website.indexOf("https")
                                    ? "https://"
                                    : "") + item.website
                                }
                              >
                                {item.website}
                              </Link>
                            )}
                          </p>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <strong>Store Status:</strong>
                            <br />
                            {item.storeStatus}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-row gap-5 mt-3">
                        <div className="flex-1">
                          <p>
                            <strong>CRM Contacts</strong>
                          </p>
                          <div>
                            {item.contacts?.map((c: any, cIdx: number) => (
                              <p
                                key={cIdx}
                                className="text-sm border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                              >
                                <strong>{c.role}</strong>
                                <br />
                                {c.name}{" "}
                                <button
                                  onClick={() => {
                                    setContactId(c.id);
                                    setName(c.name);
                                    setRole(c.role);
                                    setContact(c.contact);
                                    setEmail(c.email);
                                    setShowAddNewContact(true);
                                  }}
                                  className="text-xs text-black/50 underline inline-block ml-1.5"
                                >
                                  Edit
                                </button>{" "}
                                |{" "}
                                <button className="text-xs text-black/50 underline">
                                  Remove
                                </button>
                                <br />
                                {c.contact}
                                <br />
                                {c.email}
                              </p>
                            ))}
                          </div>
                          <button
                            onClick={() => setShowAddNewContact(true)}
                            className="text-xs underline text-fuviiblue mt-2"
                          >
                            Add New CRM Contact
                          </button>
                        </div>
                        <div className="flex-1">
                          <p>
                            <strong>Communications</strong>
                          </p>
                          <div>
                            {item.crmCommunications
                              ?.reverse()
                              .map((c: any, cIdx: number) => (
                                <p key={cIdx} className="text-sm py-1.5">
                                  <strong>{c.actionName}</strong>
                                  <br />
                                  To: {c.actionContact}
                                  <br />
                                  <span className="text-xs">
                                    on{" "}
                                    {format(
                                      new Date(c.datetime),
                                      "dd-MM-yyyy hh:mm a"
                                    )}
                                  </span>
                                </p>
                              ))}
                          </div>
                          <div className="flex flex-col gap-2 mt-2">
                            <button
                              onClick={() => setShowAddAction(true)}
                              className="text-xs underline text-fuviiblue text-left"
                            >
                              Add new communication
                            </button>
                            {/* <button className="text-xs underline text-fuviiblue text-left">
                            View all communications
                          </button> */}
                          </div>
                        </div>
                        <div className="flex-1">
                          <p>
                            <strong>Current Status</strong>
                          </p>
                          <div>
                            <p className="text-sm py-1.5">
                              <strong>{item.crmStatus.toUpperCase()}</strong>
                              <button
                                onClick={() => setShowUpdateStatus(true)}
                                className="text-xs underline text-fuviiblue inline-block ml-2"
                              >
                                Change Status
                              </button>
                              {item.crmStatusUpdates?.reverse()?.[0] ? (
                                <>
                                  <br />
                                  <span className="text-xs">
                                    Updated on{" "}
                                    {format(
                                      new Date(
                                        item.crmStatusUpdates.reverse()[0].datetime
                                      ),
                                      "dd-MM-yyyy hh:mm a"
                                    )}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <br />
                                  <span className="text-xs">
                                    Updated on{" "}
                                    {format(
                                      new Date(item.createdAt),
                                      "dd-MM-yyyy hh:mm a"
                                    )}
                                  </span>
                                </>
                              )}
                            </p>
                            <div className="flex flex-col bg-black/20 rounded-md px-3">
                              {item.crmStatusUpdates
                                ?.reverse()
                                .map((c: any, cIdx: number) => (
                                  <p key={cIdx} className="text-xs py-2">
                                    <strong>{c.status}</strong>
                                    {c.notes && (
                                      <>
                                        <br />
                                        <span>{c.notes}</span>
                                      </>
                                    )}
                                    <br />
                                    <span className="text-xs">
                                      on{" "}
                                      {format(
                                        new Date(c.datetime),
                                        "dd-MM-yyyy hh:mm a"
                                      )}
                                    </span>
                                  </p>
                                ))}
                            </div>
                          </div>
                          {/* <button className="text-xs underline text-fuviiblue">
                          View all updates
                        </button> */}
                        </div>
                      </div>
                      <div className="flex flex-row gap-5 mt-3">
                        <div className="flex-1">
                          <p>
                            <strong>Email Sent</strong>
                            <br />
                            No
                          </p>
                        </div>
                        <div className="flex-1">
                          <p>
                            <strong>SMS Sent</strong>
                            <br />
                            No
                          </p>
                        </div>
                        <div className="flex-1">
                          <p>
                            <strong>Whatsapp Sent</strong>
                            <br />
                            No
                          </p>
                        </div>
                        <div className="flex-1">
                          <p>
                            <strong>Letter Sent</strong>
                            <br />
                            No
                          </p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="text-sm">
                          <strong>Maps Link:</strong>
                          <br />
                          <Link
                            target="_blank"
                            href={item.mapLink}
                            className="text-xs underline"
                          >
                            {item.mapLink.substr(0, 100)}...
                          </Link>
                        </p>
                      </div>
                      <div className="mt-3 flex flex-row gap-7">
                        <div className="flex-1">
                          <p className="text-sm">
                            <strong>Facilities / Features:</strong>
                          </p>
                          <button
                            onClick={() => setViewFeatures((prev) => !prev)}
                            className="text-sm text-fuviiblue underline"
                          >
                            {viewFeatures ? "Hide Details" : "View Details"}
                          </button>
                          {viewFeatures && (
                            <div className="flex flex-col">
                              {item.restaurantAbout.map(
                                (ab: any, ab_idx: number) => (
                                  <p
                                    key={ab_idx}
                                    className="text-sm border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                                  >
                                    {ab}
                                  </p>
                                )
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <strong>Customer Reviews:</strong>
                          </p>
                          <button
                            onClick={() => setViewReviews((prev) => !prev)}
                            className="text-sm text-fuviiblue underline"
                          >
                            {viewReviews ? "Hide Details" : "View Details"}
                          </button>
                          {viewReviews && (
                            <div className="flex flex-col">
                              {item.customerReviews.map(
                                (ab: any, ab_idx: number) => (
                                  <p
                                    key={ab_idx}
                                    className="text-sm border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                                  >
                                    <strong>{ab.username}</strong>
                                    <br />
                                    {ab.description}
                                  </p>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            ))}
        </table>
      </div>
      <Modal
        isOpen={showAddContact}
        onClose={() => setShowAddNewContact(false)}
      >
        <div className="p-10">
          <h2 className="text-lg font-medium">Add / Update Contact</h2>
          <p className="text-sm">
            <span className="text-black/50">Restaurant:</span>{" "}
            {activeItem?.title}
          </p>

          <form
            method="post"
            action=""
            onSubmit={(e) => {
              e.preventDefault();
              doUpsertContact();
            }}
          >
            <div className="flex flex-col w-full sm:max-w-[60%] gap-5 mt-5">
              <div>
                <p className="text-sm">Contact Person Name</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Name"
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                />
              </div>
              <div>
                <p className="text-sm">Contact Person Role</p>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                >
                  <option value={""}>Choose Role</option>
                  <option value={"Owner / Partner"}>Owner / Partner</option>
                  <option value={"Admin"}>Admin</option>
                  <option value={"Manager"}>Manager</option>
                  <option value={"Staff"}>Staff</option>
                </select>
              </div>
              <div>
                <p className="text-sm">Contact Person Phone No</p>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                  placeholder="Phone number"
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                />
                <p className="text-xs text-black/50 font-normal mt-1">
                  Use comma to separate multiple phone numbers
                </p>
              </div>
              <div>
                <p className="text-sm">Contact Person Email (optional)</p>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                />
                <p className="text-xs text-black/50 font-normal mt-1">
                  Use comma to separate multiple emails
                </p>
              </div>
              <button
                type="submit"
                className="bg-fuviiblue text-base font-medium text-white rounded-md py-2.5"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </Modal>

      <Modal isOpen={showAddAction} onClose={() => setShowAddAction(false)}>
        <div className="p-10">
          <h2 className="text-lg font-medium">Add / Update Communication</h2>
          <p className="text-sm">
            <span className="text-black/50">Restaurant:</span>{" "}
            {activeItem?.title}
          </p>

          <form
            method="post"
            action=""
            onSubmit={(e) => {
              e.preventDefault();
              doUpsertCommunication();
            }}
          >
            <div className="flex flex-col w-full sm:max-w-[60%] gap-5 mt-5">
              <div>
                <p className="text-sm">Choose Contact Person</p>
                <select
                  value={actionContact}
                  onChange={(e) => setActionContact(e.target.value)}
                  required
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                >
                  <option value={""}>Choose Contact</option>
                  {activeItem?.contacts?.map((c: any) => (
                    <option key={c.id} value={`${c.name} ${c.role}`}>
                      {c.name} ({c.role})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-sm">Choose Communication Channel</p>
                <select
                  value={actionName}
                  onChange={(e) => setActionName(e.target.value)}
                  required
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                >
                  <option value={""}>Choose Channel</option>
                  <option value={"Phone Call"}>Phone Call</option>
                  <option value={"Email"}>Email</option>
                  <option value={"Whatsapp"}>Whatsapp</option>
                  <option value={"SMS"}>SMS</option>
                </select>
              </div>
              <div>
                <p className="text-sm">Notes (optional)</p>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes (optional)"
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                />
              </div>
              <button
                type="submit"
                className="bg-fuviiblue text-base font-medium text-white rounded-md py-2.5"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </Modal>

      <Modal
        isOpen={showUpdateStatus}
        onClose={() => setShowUpdateStatus(false)}
      >
        <div className="p-10">
          <h2 className="text-lg font-medium">Add / Update Status</h2>
          <p className="text-sm">
            <span className="text-black/50">Restaurant:</span>{" "}
            {activeItem?.title}
          </p>

          <form
            method="post"
            action=""
            onSubmit={(e) => {
              e.preventDefault();
              doUpsertStatus();
            }}
          >
            <div className="flex flex-col w-full sm:max-w-[60%] gap-5 mt-5">
              <div>
                <p className="text-sm">Choose Status</p>
                <select
                  value={itemStatus}
                  onChange={(e) => setItemStatus(e.target.value)}
                  required
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                >
                  <option value={""}>Choose Status</option>
                  <option value={"New"}>New</option>
                  <option value={"Follow-up"}>Follow-up</option>
                  <option value={"Demo Scheduled"}>Demo Scheduled</option>
                  <option value={"Converted"}>Converted</option>
                  <option value={"Not Interested"}>Not Interested</option>
                </select>
              </div>
              <div>
                <p className="text-sm">Notes (optional)</p>
                <input
                  type="text"
                  value={stausNotes}
                  onChange={(e) => setStatusNotes(e.target.value)}
                  placeholder="Notes (optional)"
                  className="p-3 border-solid border-[1px] border-[#ccc] rounded-md w-full mt-1 text-base"
                />
              </div>
              <button
                type="submit"
                className="bg-fuviiblue text-base font-medium text-white rounded-md py-2.5"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </Modal>
      <Loading loading={loading} />
    </div>
  );
}
