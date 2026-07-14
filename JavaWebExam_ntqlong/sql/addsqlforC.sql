ALTER TABLE boarding_records 
ADD COLUMN expected_check_out_date DATE AFTER check_in_date,
ADD COLUMN price_per_day BIGINT AFTER expected_check_out_date;

UPDATE boarding_records 
SET expected_check_out_date = COALESCE(actual_check_out, DATE_ADD(check_in_date, INTERVAL 7 DAY)),
    price_per_day = 150000
WHERE id > 0; -- WHERE id > 0 để bypass lỗi Safe Update của MySQL Workbench

ALTER TABLE boarding_records 
MODIFY COLUMN expected_check_out_date DATE NOT NULL,
MODIFY COLUMN price_per_day BIGINT NOT NULL;