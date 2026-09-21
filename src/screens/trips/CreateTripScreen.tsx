import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar } from '@/components/ui/AppBar';
import { Input } from '@/components/ui/Input';
import { Stepper } from '@/components/ui/Stepper';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { copy } from '@/copy';
import { useTripsStore } from '@/store/useTripsStore';
import { useSessionStore } from '@/store/useSessionStore';
import {
  MapPin,
  Calendar,
  Users,
  DollarSign,
  FileText,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
} from 'lucide-react';

export const CreateTripScreen: React.FC = () => {
  const navigate = useNavigate();
  const { createTrip } = useTripsStore();
  const { name, verified } = useSessionStore();

  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // Form states
  const [origin, setOrigin] = useState('Lahore (LHE)');
  const [destination, setDestination] = useState('Hunza Valley');
  const [stops, setStops] = useState('Islamabad, Naran, Babusar, Gilgit');
  const [dates, setDates] = useState('15 Nov – 22 Nov 2026');
  const [seats, setSeats] = useState(6);
  const [totalCost, setTotalCost] = useState(240000);
  const [title, setTitle] = useState('Autumn Expedition: Lahore to Hunza');
  const [description, setDescription] = useState(
    'Scenic 4x4 group road trip. Moderate hiking, shared stays, and autumn photography. All verified travellers welcome.'
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const perPersonCost = Math.round(totalCost / Math.max(1, seats));

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  const handlePublish = () => {
    const stopsList = stops
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const fullRouteStops = [
      origin,
      ...stopsList,
      destination,
    ];

    const newTrip = createTrip({
      title: title.trim() || `${origin} to ${destination}`,
      origin: origin.trim(),
      destination: destination.trim(),
      routeStops: fullRouteStops,
      host: {
        id: 'host-current',
        name: name || 'Muhammad Junaid',
        initials: 'MJ',
        gradientVariant: 'grad-2',
        verified: verified,
        rating: 5.0,
        tripsCompleted: 1,
      },
      dates: dates.trim(),
      totalSeats: seats,
      filledSeats: 1, // Host occupies 1 seat
      availableSeats: seats - 1,
      perPersonCostPKR: perPersonCost,
      members: [
        {
          id: 'mem-host',
          name: name || 'Muhammad Junaid',
          initials: 'MJ',
          gradientVariant: 'grad-2',
        },
      ],
    });

    setToastMessage(copy.screens.trips.create.successToast);
    setTimeout(() => {
      navigate(`/trips/${newTrip.id}`, { replace: true });
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-tx min-h-screen">
      <Toast
        isOpen={!!toastMessage}
        onClose={() => setToastMessage(null)}
        variant="success"
        message={toastMessage || ''}
      />

      <AppBar
        title={copy.screens.trips.create.title}
        subtitle={`${copy.screens.trips.create.stepPrefix} ${step} of ${totalSteps}`}
        onBack={handleBack}
      />

      {/* Progress Track */}
      <div className="px-4 pt-1">
        <ProgressBar
          value={(step / totalSteps) * 100}
        />
      </div>

      <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-5">
          {/* ================================================================= */}
          {/* STEP 1: ROUTE & STOPS                                             */}
          {/* ================================================================= */}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 text-ia">
                  <MapPin className="w-5 h-5" />
                  <h2 className="text-[17px] font-extrabold text-tx">
                    {copy.screens.trips.create.step1Title}
                  </h2>
                </div>
                <p className="text-[12.5px] text-t3 mt-0.5">
                  {copy.screens.trips.create.step1Subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Input
                  label={copy.screens.trips.create.originLabel}
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder={copy.screens.trips.create.originPlaceholder}
                />

                <Input
                  label={copy.screens.trips.create.destinationLabel}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={copy.screens.trips.create.destinationPlaceholder}
                />

                <div className="flex flex-col gap-1">
                  <label className="text-[12.5px] font-semibold text-t2">
                    {copy.screens.trips.create.stopsLabel}
                  </label>
                  <input
                    type="text"
                    value={stops}
                    onChange={(e) => setStops(e.target.value)}
                    placeholder={copy.screens.trips.create.stopsPlaceholder}
                    className="w-full h-[52px] px-3.5 rounded-[14px] bg-sf border border-ln text-tx text-[14.5px] focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20"
                  />
                  <span className="text-[11px] text-t3">
                    Intermediate stops for companions to see your travel path
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 2: TRAVEL DATES                                              */}
          {/* ================================================================= */}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 text-ia">
                  <Calendar className="w-5 h-5" />
                  <h2 className="text-[17px] font-extrabold text-tx">
                    {copy.screens.trips.create.step2Title}
                  </h2>
                </div>
                <p className="text-[12.5px] text-t3 mt-0.5">
                  {copy.screens.trips.create.step2Subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Input
                  label={copy.screens.trips.create.datesLabel}
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder={copy.screens.trips.create.datesPlaceholder}
                />

                <div className="p-3.5 rounded-[14px] bg-sb border border-ln flex flex-col gap-1.5 text-[12px] text-t2">
                  <span className="font-bold text-tx">Trip Duration Tip</span>
                  <span>
                    Ensure dates give companions ample time to pack and coordinate leave.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 3: SEATS & CAPACITY                                          */}
          {/* ================================================================= */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 text-ia">
                  <Users className="w-5 h-5" />
                  <h2 className="text-[17px] font-extrabold text-tx">
                    {copy.screens.trips.create.step3Title}
                  </h2>
                </div>
                <p className="text-[12.5px] text-t3 mt-0.5">
                  {copy.screens.trips.create.step3Subtitle}
                </p>
              </div>

              <div className="p-4 rounded-[18px] bg-sf border border-ln flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[14px] font-bold text-tx">
                    {copy.screens.trips.create.totalSeatsLabel}
                  </span>
                  <span className="text-[12px] text-t3">
                    Including yourself ({seats - 1} open for companions)
                  </span>
                </div>
                <Stepper
                  value={seats}
                  min={2}
                  max={12}
                  onChange={setSeats}
                  ariaLabel={copy.screens.trips.create.totalSeatsLabel}
                />
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 4: COST & EXPENSE SPLIT                                      */}
          {/* ================================================================= */}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 text-ia">
                  <DollarSign className="w-5 h-5" />
                  <h2 className="text-[17px] font-extrabold text-tx">
                    {copy.screens.trips.create.step4Title}
                  </h2>
                </div>
                <p className="text-[12.5px] text-t3 mt-0.5">
                  {copy.screens.trips.create.step4Subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[12.5px] font-semibold text-t2">
                    {copy.screens.trips.create.totalCostLabel}
                  </label>
                  <input
                    type="number"
                    value={totalCost}
                    onChange={(e) => setTotalCost(Number(e.target.value) || 0)}
                    step={1000}
                    min={1000}
                    className="w-full h-[52px] px-3.5 rounded-[14px] bg-sf border border-ln text-tx font-mono font-bold text-[16px] tabular-nums focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20"
                  />
                </div>

                {/* Live Per-Person Calculation */}
                <div className="p-4 rounded-[16px] bg-sb border border-ln flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[12px] text-t3 font-medium">
                      {copy.screens.trips.create.perPersonLabel}
                    </span>
                    <span className="text-[11px] text-t3">
                      Split evenly among {seats} seats
                    </span>
                  </div>
                  <span className="text-[18px] font-mono font-extrabold text-ia tabular-nums">
                    PKR {perPersonCost.toLocaleString()}
                  </span>
                </div>

                <div className="p-3 rounded-[12px] bg-sf border border-ln text-[11.5px] text-t3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-ia flex-shrink-0" />
                  <span>{copy.screens.trips.create.costCapHelper}</span>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* STEP 5: TITLE & DETAILS                                           */}
          {/* ================================================================= */}
          {step === 5 && (
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 text-ia">
                  <FileText className="w-5 h-5" />
                  <h2 className="text-[17px] font-extrabold text-tx">
                    {copy.screens.trips.create.step5Title}
                  </h2>
                </div>
                <p className="text-[12.5px] text-t3 mt-0.5">
                  {copy.screens.trips.create.step5Subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Input
                  label={copy.screens.trips.create.tripTitleLabel}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={copy.screens.trips.create.tripTitlePlaceholder}
                />

                <div className="flex flex-col gap-1">
                  <label className="text-[12.5px] font-semibold text-t2">
                    {copy.screens.trips.create.descriptionLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={copy.screens.trips.create.descriptionPlaceholder}
                    className="w-full p-3.5 rounded-[14px] bg-sf border border-ln text-tx text-[14px] placeholder:text-t3 focus:outline-none focus:border-ia focus:ring-2 focus:ring-ia/20 resize-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation CTAs */}
        <div className="flex items-center gap-3 pt-6 border-t border-ln mt-6">
          {step > 1 && (
            <Button
              id="create-trip-prev-btn"
              variant="neutral"
              size="md"
              onClick={handleBack}
              className="flex-1"
            >
              <ArrowLeft className="w-4 h-4 me-1.5" />
              {copy.screens.trips.create.prevBtn}
            </Button>
          )}

          {step < totalSteps ? (
            <Button
              id="create-trip-next-btn"
              variant="primary"
              size="md"
              onClick={handleNext}
              className="flex-1"
            >
              {copy.screens.trips.create.nextBtn}
              <ArrowRight className="w-4 h-4 ms-1.5" />
            </Button>
          ) : (
            <Button
              id="create-trip-publish-btn"
              variant="primary"
              size="md"
              onClick={handlePublish}
              className="flex-1"
            >
              <Check className="w-4 h-4 me-1.5" />
              {copy.screens.trips.create.publishBtn}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
