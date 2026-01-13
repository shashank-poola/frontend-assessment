import React from "react";
import { Checkbox } from "@nextui-org/checkbox";
import { Input, Select, SelectItem } from "@nextui-org/react";

const FieldRenderer = ({ field, value, onChange, label }) => {
  const handleInputChange = (e) => {
    onChange(field.name, e.target.value);
  };

  const handleCheckboxChange = (isSelected) => {
    onChange(field.name, isSelected);
  };

  const handleSelectChange = (keys) => {
    const selectedValue = Array.from(keys)[0] ?? "";
    onChange(field.name, selectedValue);
  };

  switch (field.type) {
    case "select":
      return (
        <Select
          placeholder="Text"
          label={label}
          variant="bordered"
          radius="full"
          selectedKeys={value ? [value] : []}
          onSelectionChange={handleSelectChange}
        >
          {field.options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </Select>
      );

    case "text":
      return (
        <Input
          type="text"
          label={label}
          value={value ?? ""}
          onChange={handleInputChange}
          variant="bordered"
          radius="full"
        />
      );

    case "number":
      return (
        <Input
          type="number"
          label={label}
          value={value ?? ""}
          onChange={handleInputChange}
          variant="bordered"
          radius="full"
        />
      );

    case "checkbox":
      return (
        <Checkbox isSelected={!!value} onValueChange={handleCheckboxChange}>
          Option
        </Checkbox>
      );

    default:
      return (
        <Input
          type="text"
          label={label}
          value={value ?? ""}
          onChange={handleInputChange}
          variant="bordered"
          radius="full"
        />
      );
  }
};

export default FieldRenderer;
