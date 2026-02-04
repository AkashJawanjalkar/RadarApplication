using { my.bookshop as db } from '../db/schema';

service BookService {
  entity Books as projection on db.Books;
  entity RoleLevelRiskMapping as projection on db.RoleLevelRiskMapping ;
}
