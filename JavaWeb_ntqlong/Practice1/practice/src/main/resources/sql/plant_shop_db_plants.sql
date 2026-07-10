-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: plant_shop_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `plants`
--

DROP TABLE IF EXISTS `plants`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `plants` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_ci NOT NULL,
  `category_id` bigint NOT NULL,
  `price` decimal(15,2) NOT NULL,
  `planted_date` date NOT NULL,
  `description` text,
  `image_url` varchar(500) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `quantity` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_plant_name` (`name`),
  KEY `idx_plant_category_id` (`category_id`),
  CONSTRAINT `fk_plant_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=123 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `plants`
--

LOCK TABLES `plants` WRITE;
/*!40000 ALTER TABLE `plants` DISABLE KEYS */;
INSERT INTO `plants` VALUES (90,'Sen Đá Kim Cương',1,95000.00,'2026-02-10','Cây mọng nước dễ chăm sóc.','https://images.unsplash.com/photo-1463320726281-696a485928c7','2026-07-08 08:19:06',8),(91,'Trầu Bà Vàng',1,150000.00,'2026-01-15','Lọc không khí hiệu quả.','https://images.unsplash.com/photo-1501004318641-b39e6451bec6','2026-07-08 08:19:06',15),(92,'Lưỡi Hổ',1,180000.00,'2026-03-08','Chịu hạn tốt, thích hợp văn phòng.','https://images.unsplash.com/photo-1459666644539-a9755287d6b0','2026-07-08 08:19:06',19),(93,'Lan Ý',1,220000.00,'2026-02-18','Hoa trắng đẹp, lọc không khí.','https://images.unsplash.com/photo-1416879595882-3373a0480b5b','2026-07-08 08:19:06',8),(94,'Kim Tiền',1,350000.00,'2026-01-20','Biểu tượng tài lộc.','https://images.unsplash.com/photo-1441974231531-c6227db76b6e','2026-07-08 08:19:06',12),(95,'Monstera',1,450000.00,'2026-04-05','Lá xẻ lớn, trang trí nội thất.','https://images.unsplash.com/photo-1466692476868-aef1dfb1e735','2026-07-08 08:19:06',6),(96,'Cau Tiểu Trâm',1,170000.00,'2026-03-12','Thích hợp bàn làm việc.','https://images.unsplash.com/photo-1473773508845-188df298d2d1','2026-07-08 08:19:06',18),(98,'Xương Rồng Tròn',2,60000.00,'2026-05-20','Ít cần tưới nước.','https://images.unsplash.com/photo-1459411552884-841db9b3cc2a','2026-07-08 08:19:06',0),(100,'Cây Bàng Singapore',2,780000.00,'2026-01-10','Trang trí phòng khách.','https://images.unsplash.com/photo-1483794344563-d27a8d18014e','2026-07-08 08:19:06',5),(101,'Thiết Mộc Lan',2,520000.00,'2026-02-14','Mang ý nghĩa may mắn.','https://images.unsplash.com/photo-1497250681960-ef046c08a56e','2026-07-08 08:19:06',9),(102,'Phát Tài Núi',2,480000.00,'2026-03-20','Dễ sống, ít sâu bệnh.','https://images.unsplash.com/photo-1463154545680-d59320fd685d','2026-07-08 08:19:06',0),(103,'Cẩm Tú Cầu',2,260000.00,'2026-05-08','Hoa nở đẹp.','https://images.unsplash.com/photo-1468327768560-75b778cbb551','2026-07-08 08:19:06',12),(104,'Hoa Giấy',2,210000.00,'2026-03-18','Ra hoa quanh năm.','https://images.unsplash.com/photo-1462275646964-a0e3386b89fa','2026-07-08 08:19:06',17),(105,'Mai Vạn Phúc',2,320000.00,'2026-02-28','Hoa trắng nhỏ.','https://images.unsplash.com/photo-1465379944081-7f47de8d74ac','2026-07-08 08:19:06',12),(106,'Hoa Hồng Đỏ',2,150000.00,'2026-01-30','Hoa thơm, màu sắc đẹp.','https://images.unsplash.com/photo-1490750967868-88aa4486c946','2026-07-08 08:19:06',30),(107,'Hoa Cúc',2,95000.00,'2026-02-12','Dễ trồng.','https://images.unsplash.com/photo-1473773508845-188df298d2d1','2026-07-08 08:19:06',22),(110,'Xoài Cát Hòa Lộc',3,2100000.00,'2025-08-18','Giống xoài nổi tiếng.','https://images.unsplash.com/photo-1553279768-865429fa0078','2026-07-08 08:19:06',5),(111,'Ổi Lê',3,780000.00,'2025-11-01','Cho trái quanh năm.','https://images.unsplash.com/photo-1560807707-8cc77767d783','2026-07-08 08:19:06',8),(112,'Chanh Không Hạt',3,650000.00,'2025-12-05','Dễ chăm sóc.','https://images.unsplash.com/photo-1582284540020-8acbe03f4924','2026-07-08 08:19:06',9),(113,'Mít Thái',3,1950000.00,'2025-07-10','Cho trái to.','https://images.unsplash.com/photo-1512621776951-a57141f2eefd','2026-07-08 08:19:06',2),(114,'Sầu Riêng Ri6',3,3500000.00,'2025-06-20','Giống chất lượng cao.','https://images.unsplash.com/photo-1464226184884-fa280b87c399','2026-07-08 08:19:06',1),(115,'Chuối Cau',3,950000.00,'2025-09-05','Sinh trưởng nhanh.','https://images.unsplash.com/photo-1603833665858-e61d17a86224','2026-07-08 08:19:06',6),(116,'Táo Đỏ',3,1350000.00,'2025-10-28','Cho trái ngon.','https://images.unsplash.com/photo-1567306226416-28f0efdc88ce','2026-07-08 08:19:06',4),(117,'Nho Xanh',3,2800000.00,'2025-05-15','Cần nhiều ánh sáng.','https://images.unsplash.com/photo-1519996529931-28324d5a630e','2026-07-08 08:19:06',9),(118,'Dừa Xiêm',3,1700000.00,'2025-04-12','Cho nước ngọt.','https://images.unsplash.com/photo-1502741338009-cac2772e18bc','2026-07-08 08:19:06',5),(119,'Mận An Phước',3,980000.00,'2025-11-20','Cho trái quanh năm.','https://images.unsplash.com/photo-1567306226416-28f0efdc88ce','2026-07-08 08:19:06',7);
/*!40000 ALTER TABLE `plants` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-10 17:33:20
