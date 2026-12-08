// Fichier PAC figé : aucune connexion ne passe par un proxy.
function FindProxyForURL(url, host) {
  return "DIRECT";
}
