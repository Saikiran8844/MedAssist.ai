export const MockReport = {
  reportId: "12345",
  summary: "The patient shows stable glucose levels with minor fluctuations. Cholesterol levels are slightly above the normal range and should be monitored. No abnormal findings in kidney and liver function. Current medications are consistent with OpenFDA safety guidelines.",
  charts: {
    pie: {
      title: "Lab Results Distribution",
      data: [
        { name: "Normal", value: 60 },
        { name: "High", value: 25 },
        { name: "Low", value: 15 }
      ]
    },
    bar: {
      title: "Cholesterol Levels",
      data: [
        { name: "Jan", value: 180 },
        { name: "Feb", value: 190 },
        { name: "Mar", value: 200 },
        { name: "Apr", value: 195 }
      ]
    },
    line: {
      title: "Glucose Trend",
      data: [
        { month: "Jan", value: 90 },
        { month: "Feb", value: 95 },
        { month: "Mar", value: 100 },
        { month: "Apr", value: 92 },
        { month: "May", value: 96 }
      ]
    }
  }
};
