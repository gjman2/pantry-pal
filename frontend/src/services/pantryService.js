import { httpRequest } from "./http";

export function getPantryItems() {
  return httpRequest("/api/pantry-items");
}

export function addPantryItem(item) {
  return httpRequest("/api/pantry-items", {
    method: "POST",
    body: JSON.stringify(item),
  });
}

export function updatePantryItem(id, item) {
  return httpRequest(`/api/pantry-items/${id}`, {
    method: "PUT",
    body: JSON.stringify(item),
  });
}

export function deletePantryItem(id) {
  return httpRequest(`/api/pantry-items/${id}`, {
    method: "DELETE",
  });
}
