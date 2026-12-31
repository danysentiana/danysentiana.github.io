import TechChip from "@/components/TechChip";

const TechTags = ({ items }: { items: readonly string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="flex">
        <TechChip name={item} />
      </li>
    ))}
  </ul>
);

export default TechTags;
