import React from 'react';

export interface RouteRailStop {
  code?: string;
  name: string;
  time?: string;
  caption?: string;
}

export interface RouteRailProps {
  origin: {
    code?: string;
    name: string;
    time?: string;
    caption?: string;
  };
  destination: {
    code?: string;
    name: string;
    time?: string;
    caption?: string;
  };
  stops?: RouteRailStop[];
  className?: string;
}

export const RouteRail: React.FC<RouteRailProps> = ({
  origin,
  destination,
  stops = [],
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-0 select-none ${className}`}>
      {/* Origin node: outline dot */}
      <div className="flex items-start gap-3 relative">
        <div className="flex flex-col items-center">
          <div className="w-3.5 h-3.5 rounded-full border-2 border-ia bg-sf mt-0.5 flex-shrink-0 z-10" />
          {/* Vertical rail connecting to next */}
          <div className="w-[2px] bg-gradient-to-b from-ia via-aiq/60 to-aiq h-full min-h-[28px]" />
        </div>
        <div className="flex flex-col pb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-bold text-tx">
              {origin.name}
            </span>
            {origin.code && (
              <span className="text-[12px] font-extrabold font-mono text-ia uppercase">
                {origin.code}
              </span>
            )}
            {origin.time && (
              <span className="text-[13px] font-mono text-tx tabular-nums font-semibold ms-auto">
                {origin.time}
              </span>
            )}
          </div>
          {origin.caption && (
            <span className="text-[12px] text-t3 font-medium mt-0.5">{origin.caption}</span>
          )}
        </div>
      </div>

      {/* Intermediate stops (if any) */}
      {stops.map((stop, idx) => (
        <div key={idx} className="flex items-start gap-3 relative">
          <div className="flex flex-col items-center">
            <div className="w-2.5 h-2.5 rounded-full bg-ls mt-1 flex-shrink-0 z-10" />
            <div className="w-[2px] bg-gradient-to-b from-aiq/60 via-aiq to-aiq h-full min-h-[24px]" />
          </div>
          <div className="flex flex-col pb-2.5">
            <div className="flex items-baseline gap-2">
              <span className="text-[13px] font-semibold text-t2">{stop.name}</span>
              {stop.code && (
                <span className="text-[11px] font-mono text-t3 uppercase">{stop.code}</span>
              )}
              {stop.time && (
                <span className="text-[12px] font-mono text-t2 tabular-nums ms-auto">
                  {stop.time}
                </span>
              )}
            </div>
            {stop.caption && (
              <span className="text-[11px] text-t3 font-medium">{stop.caption}</span>
            )}
          </div>
        </div>
      ))}

      {/* Destination node: filled cyan dot */}
      <div className="flex items-start gap-3 relative">
        <div className="flex flex-col items-center">
          <div className="w-3.5 h-3.5 rounded-full bg-aiq ring-2 ring-aiq/30 mt-0.5 flex-shrink-0 z-10" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-bold text-tx">
              {destination.name}
            </span>
            {destination.code && (
              <span className="text-[12px] font-extrabold font-mono text-aiq uppercase">
                {destination.code}
              </span>
            )}
            {destination.time && (
              <span className="text-[13px] font-mono text-tx tabular-nums font-semibold ms-auto">
                {destination.time}
              </span>
            )}
          </div>
          {destination.caption && (
            <span className="text-[12px] text-t3 font-medium mt-0.5">
              {destination.caption}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
