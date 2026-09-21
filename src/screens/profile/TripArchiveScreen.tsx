import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Plane, CheckCircle, Award } from 'lucide-react';
import { AppBar } from '@/components/ui/AppBar';
import { Pill } from '@/components/ui/Pill';
import { RouteRail } from '@/components/domain/RouteRail';
import { copy } from '@/copy';

export interface ArchivedTripItem {
  id: string;
  title: string;
  airline: string;
  flightCode: string;
  dates: string;
  distanceKm: number;
  origin: { code: string; name: string; time: string; caption?: string };
  destination: { code: string; name: string; time: string; caption?: string };
  stops?: { code: string; name: string; time: string; caption?: string }[];
  travelClass: string;
  companions: string[];
}

export const mockArchivedTrips: ArchivedTripItem[] = [
  {
    id: 'arch-1',
    title: 'GITEX Tech & Desert Stargazing Expedition',
    airline: 'Emirates',
    flightCode: 'EK-623',
    dates: '14 Nov – 19 Nov 2025',
    distanceKm: 1980,
    origin: { code: 'LHE', name: 'Lahore Allama Iqbal', time: '09:20 PKT', caption: 'Departed Gate 4' },
    destination: { code: 'DXB', name: 'Dubai International', time: '11:45 GST', caption: 'Arrived Terminal 3' },
    travelClass: 'Economy Flex',
    companions: ['ZK', 'BA'],
  },
  {
    id: 'arch-2',
    title: 'Summer Karakoram & Deosai Lakes Tour',
    airline: 'Pakistan International Airlines',
    flightCode: 'PK-451',
    dates: '12 Jul – 19 Jul 2025',
    distanceKm: 1240,
    origin: { code: 'ISB', name: 'Islamabad Intl', time: '07:15 PKT', caption: 'Scenic K2 corridor flight' },
    stops: [{ code: 'GIL', name: 'Gilgit Airport', time: '08:20 PKT', caption: 'Technical Mountain Stop' }],
    destination: { code: 'KDU', name: 'Skardu Airport', time: '10:00 PKT', caption: 'Touchdown Cold Desert' },
    travelClass: 'Economy Standard',
    companions: ['HF', 'MQ'],
  },
  {
    id: 'arch-3',
    title: 'Coastal Business & Tech Meetup',
    airline: 'Airblue',
    flightCode: 'PA-200',
    dates: '05 Mar – 09 Mar 2025',
    distanceKm: 1025,
    origin: { code: 'KHI', name: 'Karachi Jinnah Intl', time: '14:30 PKT', caption: 'Departed Terminal 1' },
    destination: { code: 'ISB', name: 'Islamabad Intl', time: '16:25 PKT', caption: 'Arrived Gate 8' },
    travelClass: 'Economy Classic',
    companions: ['ZK'],
  },
  {
    id: 'arch-4',
    title: 'Ottoman Heritage & Bosphorus Sail',
    airline: 'Turkish Airlines',
    flightCode: 'TK-715',
    dates: '18 Sep – 24 Sep 2024',
    distanceKm: 3950,
    origin: { code: 'LHE', name: 'Lahore Allama Iqbal', time: '06:10 PKT', caption: 'International Wing' },
    stops: [{ code: 'GYD', name: 'Baku Heydar Aliyev', time: '09:40 AZT', caption: '1h 30m Transit' }],
    destination: { code: 'IST', name: 'Istanbul Grand Airport', time: '13:15 TRT', caption: 'Arrived Gate F3' },
    travelClass: 'Economy Semi-Flexible',
    companions: ['BA', 'FA', 'UG'],
  },
];

export const TripArchiveScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-bg h-full min-h-screen">
      <AppBar
        title={copy.screens.profile.archive.title}
        subtitle={copy.screens.profile.archive.subtitle}
        showBack={true}
        onBack={() => navigate(-1)}
      />

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Metric summary banner */}
        <div className="w-full bg-sf border border-ln rounded-[18px] p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-grad-2 text-white flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[14px] font-extrabold text-tx block">
                {copy.screens.profile.archive.totalArchived}
              </span>
              <span className="text-[12px] text-t3">
                All itineraries verified & synced with airline PNRs
              </span>
            </div>
          </div>
          <Pill variant="success" className="text-[10px] font-bold">
            VERIFIED
          </Pill>
        </div>

        {/* Trips List */}
        <div className="flex flex-col gap-4">
          {mockArchivedTrips.map((trip) => (
            <div
              key={trip.id}
              className="w-full bg-sf border border-ln rounded-[20px] p-4 flex flex-col gap-3.5 shadow-sm hover:border-ia/40 transition-colors"
            >
              {/* Trip Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[15px] font-bold text-tx leading-snug">
                    {trip.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-[12px] text-t3">
                    <span className="flex items-center gap-1 font-mono">
                      <Plane className="w-3 h-3 text-ia" />
                      {trip.airline} · {trip.flightCode}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1 font-mono">
                      <Calendar className="w-3 h-3 text-t3" />
                      {trip.dates}
                    </span>
                  </div>
                </div>

                <Pill variant="neutral" className="text-[9.5px] font-bold">
                  <CheckCircle className="w-3 h-3 text-ok me-1" />
                  {copy.screens.profile.archive.completedStatus}
                </Pill>
              </div>

              {/* Mini RouteRail */}
              <div className="p-3 bg-sb/50 rounded-[14px] border border-ln">
                <RouteRail
                  origin={trip.origin}
                  destination={trip.destination}
                  stops={trip.stops}
                />
              </div>

              {/* Trip Footer info */}
              <div className="flex items-center justify-between pt-1 border-t border-ln text-[11.5px]">
                <div className="flex items-center gap-2">
                  <span className="text-t3">Travel Companions:</span>
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {trip.companions.map((initials, idx) => (
                      <div
                        key={idx}
                        className="w-6 h-6 rounded-full bg-grad-2 text-white text-[10px] font-bold flex items-center justify-center border-2 border-sf"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                </div>

                <span className="font-mono font-bold text-tx">
                  {trip.distanceKm.toLocaleString()} km
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
