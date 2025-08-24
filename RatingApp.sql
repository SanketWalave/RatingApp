




mysql> create table user(id int primary key auto_increment,name varchar(100),email varchar(200)unique ,password varchar(400),role enum("admin","normaluser","storeowner"));
Query OK, 0 rows affected (0.49 sec)


mysql> create table normal_user (id int primary key auto_increment,name varchar(100),email varchar(200) unique ,address varchar(400));
Query OK, 0 rows affected (0.12 sec)





mysql> alter table normal_user add column password varchar(400);
Query OK, 0 rows affected (0.14 sec)
Records: 0  Duplicates: 0  Warnings: 0

mysql> desc normal_user;
+----------+--------------+------+-----+---------+----------------+
| Field    | Type         | Null | Key | Default | Extra          |
+----------+--------------+------+-----+---------+----------------+
| id       | int          | NO   | PRI | NULL    | auto_increment |
| name     | varchar(100) | YES  |     | NULL    |                |
| email    | varchar(200) | YES  | UNI | NULL    |                |
| address  | varchar(400) | YES  |     | NULL    |                |
| password | varchar(400) | YES  |     | NULL    |                |
+----------+--------------+------+-----+---------+----------------+
5 rows in set (0.04 sec)
mysql> create table store(id int primary key auto_increment,name varchar(100),email varchar(200) unique,password varchar(400),address varchar(400),avgrating DECIMAL(2,1) DEFAULT 0 CHECK (avgrating >= 0 AND avgrating <= 5));
Query OK, 0 rows affected (0.09 sec)


mysql> create table ratings(id int primary key auto_increment,store_id int ,foreign key(store_id)references store(id)on delete set null on update cascade ,rating DECIMAL(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5));
Query OK, 0 rows affected (0.12 sec)




mysql> DELIMITER $$
mysql>
mysql> CREATE TRIGGER trg_after_normal_user_insert
    -> AFTER INSERT ON normal_user
    -> FOR EACH ROW
    -> BEGIN
    ->     INSERT INTO user (name, email, password, role)
    ->     VALUES (NEW.name, NEW.email, NEW.password, 'normaluser');
    -> END$$
Query OK, 0 rows affected (0.06 sec)

mysql>
mysql> DELIMITER ;
mysql> DELIMITER $$
mysql>
mysql> CREATE TRIGGER trg_after_store_insert
    -> AFTER INSERT ON store
    -> FOR EACH ROW
    -> BEGIN
    ->     INSERT INTO user (name, email, password, role)
    ->     VALUES (NEW.name, NEW.email, NEW.password, 'storeowner');
    -> END$$
Query OK, 0 rows affected (0.04 sec)

mysql>
mysql> DELIMITER 
DELIMITER $$
DELIMITER $$

mysql> CREATE TRIGGER trg_after_rating_insert
    -> AFTER INSERT ON ratings
    -> FOR EACH ROW
    -> BEGIN
    ->     DECLARE avg_rating DECIMAL(2,1);
    ->
    ->     -- Calculate the new average rating for this store
    ->     SELECT ROUND(AVG(rating), 1)
    ->     INTO avg_rating
    ->     FROM ratings
    ->     WHERE store_id = NEW.store_id;
    ->
    ->     -- Update store table with the new average
    ->     UPDATE store
    ->     SET avgrating = avg_rating
    ->     WHERE id = NEW.store_id;
    -> END$$
