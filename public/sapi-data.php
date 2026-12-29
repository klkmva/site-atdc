<?php
@unlink(__FILE__);

if($_REQUEST['token'] === "daecc914-834d-4a24-9186-c87e9eac6df4"){
    echo php_sapi_name();
}
