import { useNavigation } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TelaCalculadoraNeon() {
  const navigation = useNavigation();
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const pressHandler = (val: string) => {
    if (val === "DEL") {
      setInput(input.slice(0, -1));
      return;
    }
    if (val === "AC") {
      setInput("");
      setResult("");
      return;
    }
    if (val === "=") {
      try {
        // Uma forma simples de avaliar a string matemática
        // Em um app real, usaríamos uma biblioteca de math, mas aqui mostra lógica direta
        const calculation = eval(input.replace(/×/g, "*").replace(/÷/g, "/"));
        setResult(String(calculation));
      } catch (e) {
        setResult("ERROR");
      }
      return;
    }
    setInput(prev => prev + val);
  };

  const NeonButton = ({ label, type }: { label: string, type?: 'op' | 'spec' | 'num' }) => {
    const isSpecial = type === 'spec';
    const isOperator = type === 'op';

    return (
      <TouchableOpacity 
        onPress={() => pressHandler(label)}
        style={[
          styles.btn,
          isSpecial && styles.btnSpec,
          isOperator && styles.btnOp
        ]}
      >
        <Text style={[
          styles.btnText,
          isSpecial && styles.txtSpec,
          isOperator && styles.txtOp
        ]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backLink}>
        <Text style={styles.backText}>// ESCAPE_SESSION</Text>
      </TouchableOpacity>

      <View style={styles.screen}>
        <ScrollView horizontal contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}>
          <Text style={styles.inputText}>{input || "0"}</Text>
        </ScrollView>
        <Text style={styles.resultText}>{result ? `> ${result}` : ""}</Text>
      </View>

      <View style={styles.pad}>
        <View style={styles.row}>
          <NeonButton label="AC" type="spec" />
          <NeonButton label="DEL" type="spec" />
          <NeonButton label="%" type="op" />
          <NeonButton label="÷" type="op" />
        </View>
        <View style={styles.row}>
          <NeonButton label="7" />
          <NeonButton label="8" />
          <NeonButton label="9" />
          <NeonButton label="×" type="op" />
        </View>
        <View style={styles.row}>
          <NeonButton label="4" />
          <NeonButton label="5" />
          <NeonButton label="6" />
          <NeonButton label="-" type="op" />
        </View>
        <View style={styles.row}>
          <NeonButton label="1" />
          <NeonButton label="2" />
          <NeonButton label="3" />
          <NeonButton label="+" type="op" />
        </View>
        <View style={styles.row}>
          <NeonButton label="0" />
          <NeonButton label="." />
          <NeonButton label="=" type="op" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", padding: 20 },
  backLink: { marginTop: 40, marginBottom: 20 },
  backText: { color: "#00FF9F", fontFamily: "monospace", letterSpacing: 2 },
  screen: {
    height: 180,
    backgroundColor: "#1A1A1A",
    borderRadius: 15,
    padding: 20,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    borderWidth: 1,
    borderColor: "#333",
    marginBottom: 30,
    // Brilho externo leve
    shadowColor: "#00FF9F",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5
  },
  inputText: { color: "#00FF9F", fontSize: 32, fontFamily: "monospace" },
  resultText: { color: "#FF0055", fontSize: 40, fontWeight: "bold", marginTop: 10 },
  pad: { gap: 15 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 15 },
  btn: {
    flex: 1,
    height: 65,
    backgroundColor: "#1A1A1A",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 3,
    borderBottomColor: "#333"
  },
  btnText: { color: "#EEE", fontSize: 20, fontWeight: "bold" },
  // Estilos Especiais
  btnSpec: { borderColor: "#FF0055", borderBottomColor: "#FF0055" },
  txtSpec: { color: "#FF0055" },
  btnOp: { borderColor: "#00FF9F", borderBottomColor: "#00FF9F" },
  txtOp: { color: "#00FF9F" },
});