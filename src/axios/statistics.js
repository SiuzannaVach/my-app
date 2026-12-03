import { axiosRequest } from "./";

export const getStatisticsByDate = async (date) => {
  const data = await axiosRequest({
    url: "/archive",
    params: {
      latitude: 41.39,
      longitude: 2.15,
      start_date: date,
      end_date: date,
      daily:
        "temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max",
      timezone: "Europe/Madrid",
    },
  });

  return data;
};
