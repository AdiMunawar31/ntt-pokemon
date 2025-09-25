import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { fetchTypeList, fetchTypeDetail } from "../services/pokemonService";
import { useNavigate } from "react-router-dom";
import { getTypeChartOptions } from "../data/chart-option";

export default function DashboardPage() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const types = await fetchTypeList();

      const details = await Promise.all(
        types.map(async (type) => {
          const pokemonDetail = await fetchTypeDetail(type.name);

          const count = pokemonDetail.pokemon.filter((detail) => {
            const id = parseInt(
              detail.pokemon.url.split("/").filter(Boolean).pop() || "0",
              10
            );
            return id >= 1 && id <= 151;
          }).length;

          return { name: pokemonDetail.name, count };
        })
      );

      setData(details.filter((data) => data.count > 0));
    })();
  }, []);

  const series = [{ name: "Pokémon Count", data: data.map((d) => d.count) }];

  const options = getTypeChartOptions(
    data.map((d) => d.name),
    (idx) => {
      const typeName = data[idx]?.name;
      if (typeName) {
        navigate(`/pokemon?filter=${encodeURIComponent(typeName)}`);
      }
    }
  );

  return (
    <div className="bg-transparent p-6">
      <h1 className="text-2xl font-bold mb-6 text-center text-white">
        Pokemon Generation 1
      </h1>
      <Chart options={options} series={series} type="bar" height={500} />
    </div>
  );
}
