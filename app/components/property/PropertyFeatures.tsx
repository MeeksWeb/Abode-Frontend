import {
  LuBedDouble,
  LuCarFront,
  LuCookingPot,
  LuDoorOpen,
  LuShieldCheck,
  LuWaves,
} from "react-icons/lu";

const PropertyFeatures = () => {
  return (
       <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Features</h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuCookingPot size={24} />
            </div>
            <span>Fitted Kitchen</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuBedDouble size={24} />
            </div>
            <span>En-suite Bedrooms</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuWaves size={24} />
            </div>
            <span>Swimming Pool</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuDoorOpen size={24} />
            </div>
            <span>Balcony</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuShieldCheck size={24} />
            </div>
            <span>24/7 Security</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-neutral-100 rounded-xl flex items-center justify-center">
              <LuCarFront size={24} />
            </div>
            <span>Ample Parking</span>
          </div>
        </div>
      </section>
  )
}

export default PropertyFeatures
