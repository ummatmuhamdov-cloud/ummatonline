import { useState } from "react";
import Select from "react-select";
import type { SingleValue } from "react-select";
import { Option } from "../type";

type Props = {
  setSortBy: (value: string) => void;
};

const Sort = ({ setSortBy }: Props) => {
  const options = [
    { value: "", label: "Default" },
    { value: "title", label: "Nomi bo‘yicha" },
    { value: "price", label: "Narxi bo‘yicha" },
    { value: "rating", label: "Reyting bo‘yicha" },
  ];

  const [selectedOption, setSelectedOption] = useState<Option | null>(null);

  const handleChange = (data: SingleValue<Option>) => {
    if (data) {
      setSelectedOption(data);
      setSortBy(data.value); 
    }
  };

  return (
    <div className="sort">
      <Select
        value={selectedOption}
        onChange={handleChange}
        options={options}
        classNamePrefix="react-select"
      />
    </div>
  );
};

export default Sort;