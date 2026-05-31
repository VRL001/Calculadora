function somar() {
    let n1 = document.getElementById("n1").value ? Number(document.getElementById("n1").value) : 0;
    let n2 = document.getElementById("n2").value ? Number(document.getElementById("n2").value) : 0;
    document.getElementById("resultado").innerHTML = n1 + n2;
}