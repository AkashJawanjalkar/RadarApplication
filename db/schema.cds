namespace my.bookshop;

entity Books {
  key ID    : Integer;
  title     : String(100);
  author    : String(100);
  price     : Decimal(9,2);
  currency  : String(3);
}
entity RoleLevelRiskMapping {
  key RoleID    : Integer;
  RoleName      : String(100);
  RiskLevel     : String(50);     
  
}
