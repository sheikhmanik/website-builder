"use client";

import { useState } from "react";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

export default function Map() {

  const { secondaryFont } = useFont();

  const fallbackMapData = {
    layout: 1,
    header: "Where to Find Us",
    addressData: [
      {
        "id": 1,
        "street": "123 Food Street",
        "location": "Bhilai, Chhattisgarh, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.8831059005!2d81.640!3d21.230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x2f2!2sBhilai!5e0!3m2!1sen!2sin!4v1698234567890"
      },
      {
        "id": 2,
        "street": "456 Spice Avenue",
        "location": "Raipur, Chhattisgarh, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.123456!2d81.633!3d21.250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x3f3!2sRaipur!5e0!3m2!1sen!2sin!4v1698234567891"
      },
      {
        "id": 3,
        "street": "789 River Road",
        "location": "Durg, Chhattisgarh, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.567890!2d81.320!3d21.190!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x4a4!2sDurg!5e0!3m2!1sen!2sin!4v1698234567892"
      },
      {
        "id": 4,
        "street": "12 Park Street",
        "location": "Kolkata, West Bengal, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.123456!2d88.363!3d22.572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027d5e1f4e4b8d%3A0x5b5!2sKolkata!5e0!3m2!1sen!2sin!4v1698234567893"
      },
      {
        "id": 5,
        "street": "34 Connaught Place",
        "location": "Delhi, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.987654!2d77.216!3d28.635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1e4f4e4b8d%3A0x6c6!2sDelhi!5e0!3m2!1sen!2sin!4v1698234567894"
      },
      {
        "id": 6,
        "street": "56 Lake View Road",
        "location": "Bangalore, Karnataka, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.123456!2d77.594!3d12.971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae123456789abc%3A0x7d7!2sBangalore!5e0!3m2!1sen!2sin!4v1698234567895"
      },
      {
        "id": 7,
        "street": "78 Ocean Drive",
        "location": "Mumbai, Maharashtra, India",
        "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.123456!2d72.877!3d19.076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be123456789abc%3A0x8e8!2sMumbai!5e0!3m2!1sen!2sin!4v1698234567896"
      }
    ],
    buttons: [],
  };
  
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const mapData = homepage?.data?.map;

  const { layout, header, addressData, buttons } = { ...fallbackMapData, ...mapData };

  const [selectedMapUrl, setSelectedMapUrl] = useState<string>(
    addressData[0]?.mapUrl
  );

  return (
    <div className="bg-[var(--background)] text-[var(--text)]">
      <div className="relative container mx-auto px-5">
        <div className="flex items-center justify-center">
          <div className="text-center mb-8 max-w-2xl">
            <div className="relative group">
              <h1
                className="text-2xl sm:text-4xl font-semibold"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
          </div>
        </div>

        {layout === 1 && (
          <div className={`${secondaryFont.className} flex flex-col-reverse md:flex-row gap-6`}>
            <div className="w-full md:w-96 max-h-64 md:max-h-96 overflow-y-auto space-y-4 border border-[var(--border)] p-3 shadow-2xl bg-[var(--card)] text-[var(--card-text)]">
              {addressData.map((addr: any) => (
                <div
                  key={addr.id}
                  className="p-3 rounded border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 cursor-pointer"
                  onClick={() => setSelectedMapUrl(addr.mapUrl)}
                >
                  <div>
                    <div className="relative group">
                      <p
                        className="font-semibold text-[var(--card-text)]"
                        dangerouslySetInnerHTML={{ __html: addr.street }}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm text-[var(--card-text)]"
                        dangerouslySetInnerHTML={{ __html: addr.location }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Section */}
            <div className="w-full md:flex-1 h-64 md:h-96">
              <iframe
                src={selectedMapUrl}
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        )}

        <div className={`${secondaryFont.className} flex flex-wrap items-center justify-center gap-4 mt-5`}>
          {buttons?.map((button: CustomButton) => (
            <div key={button.id} className="relative">
              <a
                style={{
                  backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                  color: button.textColor,
                  border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                }}
                className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
                href={
                  button.url.startsWith("http://") ||
                  button.url.startsWith("https://")
                    ? button.url
                    : `https://${button.url}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {button.text}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
