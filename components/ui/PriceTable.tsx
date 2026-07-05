import { SERVICES, SERVICE_CATEGORIES } from "@/lib/constants/business";
import { cn } from "@/lib/utils";

interface PriceTableProps {
  className?: string;
}

export function PriceTable({ className }: PriceTableProps) {
  return (
    <div className={cn("space-y-12", className)}>
      {SERVICE_CATEGORIES.map((category) => {
        const items = SERVICES.filter((s) => s.category === category.id);
        if (items.length === 0) return null;

        return (
          <div key={category.id}>
            <div className="mb-6">
              <h3 className="font-serif text-2xl text-mocha-brown">{category.title}</h3>
              <p className="mt-2 max-w-2xl text-deep-brown/80">{category.description}</p>
            </div>
            <div className="overflow-hidden rounded-2xl bg-white shadow-soft">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-blush-pink/50 bg-blush-pink/30">
                    <th className="px-6 py-4 text-left text-xs font-sans font-semibold uppercase tracking-wider text-mocha-brown">
                      Service
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-sans font-semibold uppercase tracking-wider text-mocha-brown">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((service, idx) => (
                    <tr
                      key={service.id}
                      className={cn(
                        "border-b border-cream last:border-0",
                        idx % 2 === 0 ? "bg-white" : "bg-cream/50"
                      )}
                    >
                      <td className="px-6 py-4">
                        <span className="font-medium text-deep-brown">{service.name}</span>
                        {service.description && (
                          <p className="mt-0.5 text-sm text-deep-brown/60">
                            {service.description}
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right font-serif text-lg text-mocha-brown whitespace-nowrap">
                        {service.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
