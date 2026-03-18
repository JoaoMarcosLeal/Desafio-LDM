import { useEffect, useState } from "react";
import { Form, Accordion, Badge, Stack } from "react-bootstrap";
import { getAllCategories, getAllMechanics } from "../../service/api.service";
import type { Category, Mechanic } from "../../Types/BoardGame";

interface FiltersProps {
  onFilterChange: (filters: { categories: number[]; mechanics: number[] }) => void;
}

export default function Filters({ onFilterChange }: FiltersProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [mechanics, setMechanics] = useState<Mechanic[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedMechanics, setSelectedMechanics] = useState<number[]>([]);

  useEffect(() => {
    getAllCategories().then(setCategories).catch(console.error);
    getAllMechanics().then(setMechanics).catch(console.error);
  }, []);

  const handleCategoryChange = (id: number) => {
    const updated = selectedCategories.includes(id)
      ? selectedCategories.filter((c) => c !== id)
      : [...selectedCategories, id];
    setSelectedCategories(updated);
    onFilterChange({ categories: updated, mechanics: selectedMechanics });
  };

  const handleMechanicChange = (id: number) => {
    const updated = selectedMechanics.includes(id)
      ? selectedMechanics.filter((m) => m !== id)
      : [...selectedMechanics, id];
    setSelectedMechanics(updated);
    onFilterChange({ categories: selectedCategories, mechanics: updated });
  };

  return (
    <div className="p-3 bg-light border rounded">
      <h4 className="mb-3">Filtros</h4>
      <Accordion defaultActiveKey={["0", "1"]} alwaysOpen>
        <Accordion.Item eventKey="0">
          <Accordion.Header>Categorias</Accordion.Header>
          <Accordion.Body>
            <Form>
              {categories.map((cat) => (
                <Form.Check
                  key={cat.id}
                  type="checkbox"
                  id={`cat-${cat.id}`}
                  label={cat.name}
                  checked={selectedCategories.includes(cat.id)}
                  onChange={() => handleCategoryChange(cat.id)}
                />
              ))}
            </Form>
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1">
          <Accordion.Header>Mecânicas</Accordion.Header>
          <Accordion.Body>
            <Form>
              {mechanics.map((mech) => (
                <Form.Check
                  key={mech.id}
                  type="checkbox"
                  id={`mech-${mech.id}`}
                  label={mech.name}
                  checked={selectedMechanics.includes(mech.id)}
                  onChange={() => handleMechanicChange(mech.id)}
                />
              ))}
            </Form>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      
      {(selectedCategories.length > 0 || selectedMechanics.length > 0) && (
        <Stack direction="horizontal" gap={1} className="mt-3 flex-wrap">
          <Badge bg="secondary" pill style={{ cursor: 'pointer' }} onClick={() => {
            setSelectedCategories([]);
            setSelectedMechanics([]);
            onFilterChange({ categories: [], mechanics: [] });
          }}>
            Limpar tudo
          </Badge>
        </Stack>
      )}
    </div>
  );
}
