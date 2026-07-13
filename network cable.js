// Disjoint Set (Union-Find)
class DisjointSet {
  constructor(vertices) {
    this.parent = {};
    this.rank = {};

    vertices.forEach(vertex => {
      this.parent[vertex] = vertex;
      this.rank[vertex] = 0;
    });
  }

  find(vertex) {
    if (this.parent[vertex] !== vertex) {
      this.parent[vertex] = this.find(this.parent[vertex]);
    }

    return this.parent[vertex];
  }

  union(vertex1, vertex2) {
    let root1 = this.find(vertex1);
    let root2 = this.find(vertex2);

    if (root1 === root2) {
      return false; // Cycle détecté
    }

    // Union by rank
    if (this.rank[root1] < this.rank[root2]) {
      this.parent[root1] = root2;
    } 
    else if (this.rank[root1] > this.rank[root2]) {
      this.parent[root2] = root1;
    } 
    else {
      this.parent[root2] = root1;
      this.rank[root1]++;
    }

    return true;
  }
}


// Kruskal Algorithm
function kruskal(vertices, edges) {

  // Trier les câbles par coût croissant
  edges.sort((a, b) => a.weight - b.weight);

  const ds = new DisjointSet(vertices);

  let mst = [];
  let totalCost = 0;


  for (let edge of edges) {

    const {from, to, weight} = edge;


    // Vérifier si l'ajout crée un cycle
    if (ds.union(from, to)) {

      mst.push(edge);
      totalCost += weight;

    }


    // MST contient V-1 arêtes
    if (mst.length === vertices.length - 1) {
      break;
    }
  }


  return {
    connections: mst,
    cost: totalCost
  };
}



// -------------------------
// Exemple réseau informatique
// -------------------------

const computers = [
  "PC1",
  "PC2",
  "PC3",
  "PC4",
  "PC5"
];


const cables = [

  {
    from: "PC1",
    to: "PC2",
    weight: 4
  },

  {
    from: "PC1",
    to: "PC3",
    weight: 2
  },

  {
    from: "PC2",
    to: "PC3",
    weight: 5
  },

  {
    from: "PC2",
    to: "PC4",
    weight: 10
  },

  {
    from: "PC3",
    to: "PC4",
    weight: 3
  },

  {
    from: "PC3",
    to: "PC5",
    weight: 8
  },

  {
    from: "PC4",
    to: "PC5",
    weight: 6
  }

];


// Exécution
const result = kruskal(computers, cables);


// Affichage
console.log("Selected Connections:");

result.connections.forEach(edge => {
  console.log(
    `${edge.from} -- ${edge.to} : ${edge.weight}`
  );
});


console.log(
  "Total Network Cost:",
  result.cost
);