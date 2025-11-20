import { useContext } from "react";
import { CompaniesContext } from "./CompaniesContext";

export default function useCompanies() {
  return useContext(CompaniesContext);
}
